
"use client";

import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileMusic, X, LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function FileUploader() {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleUpload = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) {
      return;
    }

    setIsUploading(true);

    // This is a mock upload. In a real app, you would handle the file upload
    // to your backend storage here.
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsUploading(false);
    setFiles([]); // Clear files after successful upload
    toast({
      title: "Upload Successful",
      description: `${acceptedFiles.length} song(s) have been added to your library.`,
    });
  }, [toast]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const audioFiles = acceptedFiles.filter(file => file.type.startsWith('audio/'));
    if (audioFiles.length > 0) {
      setFiles(prevFiles => [...prevFiles, ...audioFiles]);
      handleUpload(audioFiles);
    }
  }, [handleUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.ogg', '.flac', '.m4a']
    },
    disabled: isUploading,
  });

  const removeFile = (fileToRemove: File) => {
    setFiles(files.filter(file => file !== fileToRemove));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Music</CardTitle>
        <CardDescription>Add your own music files to your library. Supported formats: MP3, WAV, OGG, FLAC.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div 
          {...getRootProps()} 
          className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors
            ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}
            ${isUploading ? 'cursor-not-allowed opacity-60' : ''}`}
        >
          <input {...getInputProps()} />
          {isUploading ? (
            <div className="text-center">
                <LoaderCircle className="mx-auto h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 font-semibold">Uploading...</p>
                <p className="text-sm text-muted-foreground">Please wait while your files are being uploaded.</p>
            </div>
          ) : (
            <div className="text-center">
                <UploadCloud className="w-12 h-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">
                {isDragActive ? "Drop the files here ..." : "Drag 'n' drop some files here, or click to select files"}
                </p>
            </div>
          )}
        </div>

        {files.length > 0 && !isUploading && (
          <div className="space-y-2">
            <h4 className="font-semibold">Queued for upload:</h4>
            <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {files.map((file, index) => (
                <li key={index} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                  <div className="flex items-center gap-3 truncate">
                    <FileMusic className="w-5 h-5 text-primary" />
                    <span className="truncate text-sm">{file.name}</span>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(file)}>
                    <X className="w-4 h-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
