import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import sharp from "sharp";
import archiver from "archiver";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Multer setup for memory storage
  const storage = multer.memoryStorage();
  const upload = multer({ 
    storage,
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB limit
      files: 20 // Max 20 files
    }
  });

  // API Routes
  app.post("/api/convert", upload.array("images"), async (req, res) => {
    try {
      const files = req.files as Express.Multer.File[];
      const targetFormat = (req.body.format as string) || "webp";
      
      if (!files || files.length === 0) {
        return res.status(400).json({ error: "No files uploaded" });
      }

      const convertedFiles: { buffer: Buffer; name: string }[] = [];

      for (const file of files) {
        const originalName = path.parse(file.originalname).name;
        const newName = `${originalName}.${targetFormat}`;
        
        let sharpInstance = sharp(file.buffer);
        
        // Apply format-specific options if needed
        if (targetFormat === "jpg" || targetFormat === "jpeg") {
          sharpInstance = sharpInstance.jpeg({ quality: 90 });
        } else if (targetFormat === "png") {
          sharpInstance = sharpInstance.png();
        } else if (targetFormat === "webp") {
          sharpInstance = sharpInstance.webp({ quality: 85 });
        } else if (targetFormat === "avif") {
          sharpInstance = sharpInstance.avif({ quality: 65 });
        } else if (targetFormat === "gif") {
          sharpInstance = sharpInstance.gif();
        }

        const buffer = await sharpInstance.toBuffer();
        convertedFiles.push({ buffer, name: newName });
      }

      if (convertedFiles.length === 1) {
        // Return single file
        res.set("Content-Type", `image/${targetFormat === 'jpg' ? 'jpeg' : targetFormat}`);
        res.set("Content-Disposition", `attachment; filename="${convertedFiles[0].name}"`);
        return res.send(convertedFiles[0].buffer);
      } else {
        // Return ZIP archive
        const archive = archiver("zip", { zlib: { level: 9 } });
        res.set("Content-Type", "application/zip");
        res.set("Content-Disposition", 'attachment; filename="converted_images.zip"');
        
        archive.pipe(res);
        
        for (const file of convertedFiles) {
          archive.append(file.buffer, { name: file.name });
        }
        
        await archive.finalize();
      }
    } catch (error) {
      console.error("Conversion error:", error);
      res.status(500).json({ error: "Failed to convert images" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
