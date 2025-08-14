import React from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Trash2, FileText } from "lucide-react";

interface FileFieldProps {
  label: string;
  name: string;
  value: any;
  fileType?: "image" | "document";
  showPreview?: boolean;
  previewUrl?: string;
  error?: string;
  accept?: string;
  onChange: (file: File | null) => void;
  onRemoveAvatar?: () => void;
  initialFileName?: string;
}

export const FileField: React.FC<FileFieldProps> = ({
  label,
  name,
  value,
  fileType,
  showPreview = true,
  previewUrl,
  error,
  accept,
  onChange,
  onRemoveAvatar,
  initialFileName
}) => (
  <div className="space-y-2">
    <Label htmlFor={name}>
      <span dangerouslySetInnerHTML={{ __html: label }} />
    </Label>
    {fileType === "image" && showPreview && (
      <div className="flex justify-center">
        <div className="relative">
          <Avatar className="h-24 w-24 border-2 border-gray-200 shadow-sm">
            <AvatarImage src={
              value instanceof File
                ? URL.createObjectURL(value)
                : previewUrl || "/placeholder.svg"
            } alt="Preview" />
            <AvatarFallback>Preview</AvatarFallback>
          </Avatar>
          {onRemoveAvatar && (value || previewUrl) && (
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 h-6 w-6"
              onClick={onRemoveAvatar}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    )}
    <Input
      id={name}
      type="file"
      accept={accept}
      onChange={e => {
        const file = e.target.files?.[0] || null;
        onChange(file);
      }}
    />
    {fileType === "document" && initialFileName && (
      <div className="text-sm text-gray-500 flex items-center gap-2">
        <FileText className="h-4 w-4" />
        <span>Archivo actual: {initialFileName}</span>
      </div>
    )}
    {error && <span className="text-sm text-red-500">{error}</span>}
  </div>
);
