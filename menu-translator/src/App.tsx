import { useState } from 'react'
import { HomePage } from './components/HomePage'
import { MenuScanner } from './components/MenuScanner'
import { TranslationDisplay } from './components/TranslationDisplay'
import './App.css'

export interface MenuItem {
  id: string
  originalName: string
  translatedName: string
  description: string
  ingredients: string[]
  allergens: string[]
  origin: string
  price?: string
  image: string
  category: string
}

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'scanner' | 'results'>('home')
  const [translatedItems, setTranslatedItems] = useState<MenuItem[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleStartDemo = () => {
    setCurrentView('scanner')
  }

  const handleMenuUploaded = async (_file: File) => {
    setIsLoading(true)
    
    setTimeout(() => {
      const mockTranslatedItems: MenuItem[] = [
        {
          id: '1',
          originalName: 'Coq au Vin',
          translatedName: 'Chicken in Wine',
          description: 'Traditional French dish of chicken braised in red wine with mushrooms, onions, and herbs',
          ingredients: ['Chicken', 'Red wine', 'Mushrooms', 'Pearl onions', 'Bacon', 'Thyme', 'Bay leaves'],
          allergens: ['Contains alcohol'],
          origin: 'France',
          price: '$28',
          image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop',
          category: 'Main Course'
        },
        {
          id: '2',
          originalName: 'Bouillabaisse',
          translatedName: 'Provençal Fish Stew',
          description: 'Traditional Mediterranean seafood stew with saffron, fennel, and rouille sauce',
          ingredients: ['Mixed fish', 'Shellfish', 'Saffron', 'Fennel', 'Tomatoes', 'Olive oil', 'Garlic'],
          allergens: ['Shellfish', 'Fish'],
          origin: 'Provence, France',
          price: '$35',
          image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
          category: 'Main Course'
        },
        {
          id: '3',
          originalName: 'Tarte Tatin',
          translatedName: 'Upside-Down Apple Tart',
          description: 'Classic French dessert with caramelized apples baked under buttery pastry',
          ingredients: ['Apples', 'Sugar', 'Butter', 'Puff pastry', 'Vanilla'],
          allergens: ['Gluten', 'Dairy'],
          origin: 'France',
          price: '$12',
          image: 'https://images.unsplash.com/photo-1621743478914-cc8a86d7e9b5?w=400&h=300&fit=crop',
          category: 'Dessert'
        },
        {
          id: '4',
          originalName: 'Ratatouille',
          translatedName: 'Vegetable Stew',
          description: 'Traditional Provençal stewed vegetable dish with eggplant, zucchini, peppers, and herbs',
          ingredients: ['Eggplant', 'Zucchini', 'Bell peppers', 'Tomatoes', 'Onions', 'Garlic', 'Herbs de Provence'],
          allergens: ['None'],
          origin: 'Provence, France',
          price: '$18',
          image: 'https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400&h=300&fit=crop',
          category: 'Vegetarian'
        },
        {
          id: '5',
          originalName: 'Crème Brûlée',
          translatedName: 'Burnt Cream',
          description: 'Rich vanilla custard topped with caramelized sugar crust',
          ingredients: ['Heavy cream', 'Egg yolks', 'Sugar', 'Vanilla bean'],
          allergens: ['Dairy', 'Eggs'],
          origin: 'France',
          price: '$10',
          image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
          category: 'Dessert'
        },
        {
          id: '6',
          originalName: 'Escargots de Bourgogne',
          translatedName: 'Burgundy Snails',
          description: 'Traditional French appetizer of snails cooked in garlic, parsley, and butter',
          ingredients: ['Snails', 'Garlic', 'Parsley', 'Butter', 'White wine'],
          allergens: ['Mollusks', 'Dairy'],
          origin: 'Burgundy, France',
          price: '$16',
          image: 'https://images.unsplash.com/photo-1559847844-d721426d6edc?w=400&h=300&fit=crop',
          category: 'Appetizer'
        }
      ]
      
      setTranslatedItems(mockTranslatedItems)
      setIsLoading(false)
      setCurrentView('results')
    }, 2000)
  }

  const handleBackToHome = () => {
    setCurrentView('home')
    setTranslatedItems([])
  }

  const handleBackToScanner = () => {
    setCurrentView('scanner')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {currentView === 'home' && (
        <HomePage onStartDemo={handleStartDemo} />
      )}
      
      {currentView === 'scanner' && (
        <MenuScanner 
          onMenuUploaded={handleMenuUploaded}
          onBackToHome={handleBackToHome}
          isLoading={isLoading}
        />
      )}
      
      {currentView === 'results' && (
        <TranslationDisplay 
          items={translatedItems}
          onBackToHome={handleBackToHome}
          onBackToScanner={handleBackToScanner}
        />
      )}
    </div>
  )
}

export default App
