import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Camera, Globe, Utensils, Zap, CheckCircle, Star } from 'lucide-react'

interface HomePageProps {
  onStartDemo: () => void
}

export function HomePage({ onStartDemo }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-16 sm:py-24">
          <div className="text-center text-white">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
              Translate Any Menu
              <span className="block text-yellow-300">Instantly with AI</span>
            </h1>
            <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Never wonder what you're ordering again. Our AI-powered translator explains every dish, 
              ingredient, and cultural context in seconds.
            </p>
            <Button 
              onClick={onStartDemo}
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 text-lg rounded-full shadow-lg transform transition hover:scale-105"
            >
              <Camera className="mr-2 h-5 w-5" />
              Try Demo Now
            </Button>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="relative mt-12 mx-auto max-w-4xl px-4">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop&q=80"
              alt="Restaurant menu with various international dishes"
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three simple steps to understand any menu, anywhere in the world
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Camera className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">1. Scan or Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Take a photo of any menu or upload an existing image. Our AI works with any language or cuisine.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">2. AI Translation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Our advanced AI instantly translates and explains each dish, including ingredients and preparation methods.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Utensils className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">3. Explore & Order</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Browse detailed descriptions, see beautiful food images, and make informed choices with confidence.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose MenuTranslate?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">100+ Languages</h3>
              <p className="text-gray-600">Support for menus in any language, from Japanese to Arabic to French</p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Allergy Info</h3>
              <p className="text-gray-600">Detailed allergen information to keep you safe while dining</p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Cultural Context</h3>
              <p className="text-gray-600">Learn about dish origins, traditions, and preparation styles</p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Instant Results</h3>
              <p className="text-gray-600">Get translations and explanations in under 3 seconds</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Explore World Cuisine?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers and food lovers who never order blindly again
          </p>
          <Button 
            onClick={onStartDemo}
            size="lg"
            className="bg-white hover:bg-gray-100 text-blue-600 font-semibold px-8 py-4 text-lg rounded-full shadow-lg transform transition hover:scale-105"
          >
            <Camera className="mr-2 h-5 w-5" />
            Start Translating Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 MenuTranslate. Powered by advanced AI technology.
          </p>
        </div>
      </footer>
    </div>
  )
}
