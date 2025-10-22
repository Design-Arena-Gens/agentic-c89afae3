import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Camera, Upload, ArrowLeft, Loader2, Image as ImageIcon } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

interface MenuScannerProps {
  onMenuUploaded: (file: File) => void
  onBackToHome: () => void
  isLoading: boolean
}

export function MenuScanner({ onMenuUploaded, onBackToHome, isLoading }: MenuScannerProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleUpload = () => {
    if (selectedFile) {
      setProgress(0)
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 200)
      
      onMenuUploaded(selectedFile)
      
      setTimeout(() => {
        setProgress(100)
        clearInterval(interval)
      }, 2000)
    }
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click()
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <Button
          variant="ghost"
          onClick={onBackToHome}
          className="mb-6"
          disabled={isLoading}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">Upload Your Menu</CardTitle>
            <CardDescription className="text-lg">
              Take a photo or upload an image of any menu to get instant translations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!previewUrl && !isLoading && (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer"
                onClick={handleCameraClick}
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <ImageIcon className="h-10 w-10 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-700 mb-2">
                      Drop your menu image here
                    </p>
                    <p className="text-gray-500">
                      or click to browse from your device
                    </p>
                  </div>
                  <div className="flex gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Camera className="h-4 w-4" />
                      <span>Take Photo</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Upload className="h-4 w-4" />
                      <span>Upload Image</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelect}
              className="hidden"
            />

            {previewUrl && !isLoading && (
              <div className="space-y-4">
                <div className="rounded-lg overflow-hidden border-2 border-gray-200">
                  <img
                    src={previewUrl}
                    alt="Menu preview"
                    className="w-full h-auto max-h-96 object-contain bg-gray-50"
                  />
                </div>
                <div className="flex gap-4">
                  <Button
                    onClick={handleCameraClick}
                    variant="outline"
                    className="flex-1"
                  >
                    <Camera className="mr-2 h-4 w-4" />
                    Choose Different Image
                  </Button>
                  <Button
                    onClick={handleUpload}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Translate Menu
                  </Button>
                </div>
              </div>
            )}

            {isLoading && (
              <div className="space-y-6 py-8">
                <div className="flex flex-col items-center space-y-4">
                  <Loader2 className="h-16 w-16 text-blue-600 animate-spin" />
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold">Processing Your Menu</h3>
                    <p className="text-gray-600">
                      Our AI is analyzing and translating the menu items...
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-center text-gray-500">{progress}% complete</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-blue-800">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                    <span>Detecting menu items...</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-800">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                    <span>Translating dish names...</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-800">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                    <span>Analyzing ingredients and allergens...</span>
                  </div>
                </div>
              </div>
            )}

            {!previewUrl && !isLoading && (
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold mb-3 text-gray-900">Tips for best results:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Ensure the menu is well-lit and text is clearly visible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Capture the entire menu or specific sections you want translated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Hold your device steady to avoid blurry images</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Works with printed menus, handwritten menus, and digital displays</span>
                  </li>
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
