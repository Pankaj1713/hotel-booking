"use client";

import AWS from "aws-sdk";

AWS.config.update({
  region: process.env.NEXT_PUBLIC_AWS_REGION,
  credentials: new AWS.CognitoIdentityCredentials({
    IdentityPoolId: process.env.NEXT_PUBLIC_AWS_IDENTITY_POOL_ID,
  }),
});

export async function uploadToS3(file) {
  const s3 = new AWS.S3({
    apiVersion: "2006-03-01",
    params: { Bucket: process.env.NEXT_PUBLIC_AWS_BUCKET_NAME },
  });

  const fileName = `${Date.now()}-${file.name}`;

  const upload = new AWS.S3.ManagedUpload({
    params: {
      Bucket: process.env.NEXT_PUBLIC_AWS_BUCKET_NAME,
      Key: fileName,
      Body: file,
      ContentType: file.type,
      ACL: "public-read",
    },
  });

  try {
    const data = await upload.promise();

    return {
      success: true,
      url: data.Location,
      name: fileName,
    };
  } catch (error) {
    console.error("S3 Upload Error:", error);
    return {
      success: false,
      error: error.message || "Upload failed",
    };
  }
}

export async function deleteFromS3(fileName) {
  const s3 = new AWS.S3();

  const params = {
    Bucket: process.env.NEXT_PUBLIC_AWS_BUCKET_NAME,
    Key: fileName,
  };

  try {
    await s3.deleteObject(params).promise();
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

// utils/generateThumbnail.js
export const generateVideoThumbnail = (file) => {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.src = URL.createObjectURL(file);
    video.onloadedmetadata = () => {
      video.currentTime = 1; // Capture frame at 1 second
    };
    video.onseeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        const thumbFile = new File([blob], "thumb.jpg", { type: "image/jpeg" });
        resolve(thumbFile);
      }, "image/jpeg");
    };
  });
};
