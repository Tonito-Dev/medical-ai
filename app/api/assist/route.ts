import { NextResponse } from "next/server";
import { cohere } from '@/lib/cohere'

export async function POST(req: Request) {
    const {issue} = await req.json()
    const prompt = `Asa medical device specialist, provide detailed troubleshooting for: ${issue} 
    For each device mentioned:
        1. Start with a clear heading identifying the device
        2. List step-by-step troubleshooting instructions
        3. Include specific calibration procedures if applicable
        4. Provide cleaning and maintenance recommendations
        5. Highlight any safety concerns or precautions
        6. Suggest when professional service is needed

        Format the response clearly with bullet points and separate sections for each device.
        Do not include the original question in your response.`
    
    try{
        const result = await cohere.generate({
            model: 'command-r-plus',
            prompt,
            maxTokens: 400,
            temperature: 0.7
        })
        return NextResponse.json({result: result.generations[0].text}) 
    } catch(e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 })
    }
}