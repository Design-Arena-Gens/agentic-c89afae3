import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ArrowLeft, Camera, MapPin, AlertCircle, ChefHat, Leaf } from 'lucide-react'
import { MenuItem } from '../App'

interface TranslationDisplayProps {
  items: MenuItem[]
  onBackToHome: () => void
  onBackToScanner: () => void
}

export function TranslationDisplay({ items, onBackToHome, onBackToScanner }: TranslationDisplayProps) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [filter, setFilter] = useState<string>('all')

  const categories = ['all', ...Array.from(new Set(items.map(item => item.category)))]
  
  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.category === filter)

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <Button
            variant="ghost"
            onClick={onBackToHome}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <Button
            variant="outline"
            onClick={onBackToScanner}
          >
            <Camera className="mr-2 h-4 w-4" />
            Scan Another Menu
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Your Translated Menu
          </h1>
          <p className="text-lg text-gray-600">
            Tap any dish to see detailed information, ingredients, and allergens
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(category => (
            <Button
              key={category}
              variant={filter === category ? 'default' : 'outline'}
              onClick={() => setFilter(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.translatedName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-white text-gray-900 shadow-md">
                    {item.category}
                  </Badge>
                </div>
                {item.price && (
                  <div className="absolute bottom-2 right-2">
                    <Badge className="bg-blue-600 text-white shadow-md">
                      {item.price}
                    </Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 line-clamp-1">
                      {item.translatedName}
                    </h3>
                    <p className="text-sm text-gray-500 italic line-clamp-1">
                      {item.originalName}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="h-3 w-3" />
                    <span>{item.origin}</span>
                  </div>
                  {item.allergens.length > 0 && item.allergens[0] !== 'None' && (
                    <div className="flex items-center gap-2 text-xs text-orange-600">
                      <AlertCircle className="h-3 w-3" />
                      <span>Contains allergens</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
            {selectedItem && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">
                    {selectedItem.translatedName}
                  </DialogTitle>
                  <DialogDescription className="text-base italic text-gray-600">
                    Original: {selectedItem.originalName}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="rounded-lg overflow-hidden">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.translatedName}
                      className="w-full h-64 object-cover"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="text-sm">
                      {selectedItem.category}
                    </Badge>
                    {selectedItem.price && (
                      <Badge className="bg-blue-600 text-white text-sm">
                        {selectedItem.price}
                      </Badge>
                    )}
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <ChefHat className="h-5 w-5 text-gray-600" />
                      Description
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <Leaf className="h-5 w-5 text-green-600" />
                      Ingredients
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.ingredients.map((ingredient, index) => (
                        <Badge key={index} variant="secondary" className="text-sm">
                          {ingredient}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      Origin
                    </h4>
                    <p className="text-gray-700">{selectedItem.origin}</p>
                  </div>

                  <div className={`rounded-lg p-4 ${
                    selectedItem.allergens.length > 0 && selectedItem.allergens[0] !== 'None'
                      ? 'bg-orange-50 border border-orange-200'
                      : 'bg-green-50 border border-green-200'
                  }`}>
                    <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <AlertCircle className={`h-5 w-5 ${
                        selectedItem.allergens.length > 0 && selectedItem.allergens[0] !== 'None'
                          ? 'text-orange-600'
                          : 'text-green-600'
                      }`} />
                      Allergen Information
                    </h4>
                    {selectedItem.allergens.length > 0 && selectedItem.allergens[0] !== 'None' ? (
                      <div className="space-y-2">
                        <p className="text-orange-800 font-medium">
                          This dish contains the following allergens:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedItem.allergens.map((allergen, index) => (
                            <Badge key={index} className="bg-orange-600 text-white">
                              {allergen}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-green-800">
                        No common allergens detected in this dish.
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
