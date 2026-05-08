import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { uploadBufferToCloudinary } from "@/lib/cloudinary";

const maxUploadSize = 10 * 1024 * 1024;

export async function POST(request: Request) {
  await requireAdmin();

  const formData = await request.formData();
  const file = formData.get("file");
  const folder = String(formData.get("folder") ?? "portfolio");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file was provided." }, { status: 400 });
  }

  if (file.size > maxUploadSize) {
    return NextResponse.json({ error: "File size must be 10MB or less." }, { status: 400 });
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const upload = await uploadBufferToCloudinary(buffer, {
      folder: `resume-5/${folder}`,
      resourceType: "auto",
    });

    return NextResponse.json({
      url: upload.secure_url,
      publicId: upload.public_id,
      resourceType: upload.resource_type,
      bytes: upload.bytes,
      format: upload.format,
    });
  } catch (error) {
    console.error("Cloudinary upload failed", error);
    return NextResponse.json(
      { error: "Unable to upload file. Check Cloudinary configuration." },
      { status: 500 },
    );
  }
}
