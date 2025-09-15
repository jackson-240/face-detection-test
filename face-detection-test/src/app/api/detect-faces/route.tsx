import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image } = body;
    const apiKey = process.env.ROBOFLOW_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "API key required" }, { status: 400 });
    }
    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    /**
     * Replace YOUR_WORKSPACE_NAME with your actual workspace name
     * You can find this url in your Workflow > Deploy > Code Language: Javascript Fetch
     */
    const inferenceUrl =
      "https://serverless.roboflow.com/infer/workflows/{YOUR_WORKSPACE_NAME}/detect-faces";

    const response = await fetch(inferenceUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        inputs: {
          image: { type: "base64", value: image },
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Roboflow API error: ${response.status}`);
    }

    const result = await response.json();

    return NextResponse.json({ result: result });
  } catch {
    return NextResponse.json(
      { error: "Failed to detect faces" },
      { status: 500 }
    );
  }
}
