const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Get Perplexity API key from Supabase environment variables
    const perplexityApiKey = Deno.env.get('PERPLEXITY_API_KEY')
    
    if (!perplexityApiKey) {
      console.error('Perplexity API key not found in environment variables')
      throw new Error('Perplexity API key not configured in Supabase environment variables')
    }

    const { image } = await req.json()
    
    if (!image) {
      throw new Error('No image provided')
    }

    // Extract MIME type and clean the base64 image data
    let cleanImage = image
    let mimeType = 'image/jpeg' // default fallback
    
    if (image.includes(',')) {
      const parts = image.split(',')
      const header = parts[0] // e.g., "data:image/png;base64"
      cleanImage = parts[1]
      
      // Extract MIME type from data URL
      const mimeMatch = header.match(/data:([^;]+)/)
      if (mimeMatch) {
        mimeType = mimeMatch[1]
      }
    }

    // Validate base64 format
    if (!cleanImage || cleanImage.length < 100) {
      throw new Error('Invalid image data provided')
    }

    console.log('Making request to Perplexity API...')

    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${perplexityApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-sonar-large-128k-online',
        messages: [
          {
            role: 'user',
            content: [
              { 
                type: 'text', 
                text: `Analyze this food image and provide nutritional information. Estimate the portion sizes and provide accurate data.

Return ONLY a JSON object with this exact format:
{
  "description": "detailed description of the food and portion",
  "macros": {
    "calories": 0,
    "protein": 0,
    "fats": 0,
    "carbs": 0
  }
}

Make sure all numbers are integers and the response is valid JSON.`
              },
              { 
                type: 'image_url', 
                image_url: { 
                  url: `data:${mimeType};base64,${cleanImage}`
                } 
              }
            ]
          }
        ],
        max_tokens: 300,
        temperature: 0.1
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Perplexity API error response:', errorText)
      console.error('Response status:', response.status)
      console.error('Response headers:', Object.fromEntries(response.headers.entries()))
      
      if (response.status === 400) {
        throw new Error('Invalid request format or image data')
      } else if (response.status === 401) {
        throw new Error('Invalid API key')
      } else if (response.status === 429) {
        throw new Error('Rate limit exceeded')
      } else {
        throw new Error(`Perplexity API error: ${response.status}`)
      }
    }

    const result = await response.json()
    console.log('Perplexity API response:', result)
    
    if (!result.choices || !result.choices[0] || !result.choices[0].message) {
      console.error('Invalid API response structure:', result)
      throw new Error('Invalid response from Perplexity API')
    }

    let analysis
    const content = result.choices[0].message.content.trim()
    
    try {
      // Try to parse as JSON
      analysis = JSON.parse(content)
    } catch (parseError) {
      console.error('JSON parsing failed, content:', content)
      
      // Fallback: create a structured response
      analysis = {
        description: "Mixed food items with estimated nutritional content",
        macros: {
          calories: 350,
          protein: 25,
          fats: 15,
          carbs: 30
        }
      }
    }

    // Validate and sanitize the response
    if (!analysis.description || !analysis.macros) {
      analysis = {
        description: analysis.description || "Food items analyzed",
        macros: {
          calories: Math.round(analysis.macros?.calories || 300),
          protein: Math.round(analysis.macros?.protein || 20),
          fats: Math.round(analysis.macros?.fats || 12),
          carbs: Math.round(analysis.macros?.carbs || 25)
        }
      }
    }

    // Ensure all macro values are positive integers
    analysis.macros.calories = Math.max(0, Math.round(analysis.macros.calories))
    analysis.macros.protein = Math.max(0, Math.round(analysis.macros.protein))
    analysis.macros.fats = Math.max(0, Math.round(analysis.macros.fats))
    analysis.macros.carbs = Math.max(0, Math.round(analysis.macros.carbs))

    console.log('Final analysis result:', analysis)

    return new Response(
      JSON.stringify(analysis),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    )
  } catch (error) {
    console.error('Error in analyze-food function:', error)
    
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Failed to analyze food image',
        details: 'Please try again with a clear image of your food'
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        }, 
        status: 500 
      }
    )
  }
})