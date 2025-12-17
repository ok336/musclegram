import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { BicepsFlexedIcon as Muscle } from 'lucide-react'
import type { MuscleData } from './HumanModel3D'

interface Article {
  id: string
  title: string
  content: string
  type: 'pain_relief' | 'strength_training' | 'education'
  viewCount: number
  createdAt: string
}

interface Comment {
  id: string
  userName: string
  content: string
  rating: number
  createdAt: string
}

interface MuscleSidebarProps {
  muscle: MuscleData | null
  onClose: () => void
  articles?: Article[]
  comments?: Comment[]
}

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Biceps Tendonitis Treatment',
    content: 'Learn effective treatments for biceps tendonitis including rest, ice therapy, and progressive strengthening exercises.',
    type: 'pain_relief',
    viewCount: 1250,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Building Bigger Biceps',
    content: 'Comprehensive guide to building stronger, bigger biceps through targeted exercises and proper nutrition.',
    type: 'strength_training',
    viewCount: 3420,
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    title: 'Biceps Anatomy 101',
    content: 'Understanding the anatomy and function of the biceps muscle group for better training results.',
    type: 'education',
    viewCount: 890,
    createdAt: '2024-01-05'
  }
]

const mockComments: Comment[] = [
  {
    id: '1',
    userName: 'FitnessPro',
    content: 'Great explanation of biceps function! Really helped me understand proper form.',
    rating: 5,
    createdAt: '2024-01-20'
  },
  {
    id: '2',
    userName: 'GymNewbie',
    content: 'As someone new to fitness, this information is invaluable. Thank you!',
    rating: 4,
    createdAt: '2024-01-18'
  }
]

const MuscleSidebar: React.FC<MuscleSidebarProps> = ({ muscle, onClose, articles = mockArticles, comments = mockComments }) => {
  if (!muscle) return null

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pain_relief': return 'bg-red-100 text-red-800'
      case 'strength_training': return 'bg-blue-100 text-blue-800'
      case 'education': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'pain_relief': return 'Pain Relief'
      case 'strength_training': return 'Strength Training'
      case 'education': return 'Education'
      default: return 'General'
    }
  }

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Muscle className="h-8 w-8 text-blue-600" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{muscle.name_en}</h2>
                <p className="text-lg text-gray-600">{muscle.name_zh}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </Button>
          </div>
          
          <Badge variant="secondary" className="capitalize">
            {muscle.category.replace('_', ' ')}
          </Badge>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1">
          <div className="p-6">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="articles">Articles</TabsTrigger>
                <TabsTrigger value="comments">Comments</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Muscle Overview</CardTitle>
                    <CardDescription>
                      Learn about the {muscle.name_en} ({muscle.name_zh})
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Function</h4>
                        <p className="text-gray-600">
                          The {muscle.name_en} is a major muscle group responsible for movement and stability. 
                          It plays a crucial role in daily activities and exercise performance.
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Common Issues</h4>
                        <ul className="text-gray-600 space-y-1">
                          <li>• Muscle strain and overuse injuries</li>
                          <li>• Tendonitis and inflammation</li>
                          <li>• Weakness due to poor training form</li>
                          <li>• Imbalances from asymmetric training</li>
                        </ul>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Training Tips</h4>
                        <ul className="text-gray-600 space-y-1">
                          <li>• Warm up properly before exercise</li>
                          <li>• Focus on proper form over heavy weights</li>
                          <li>• Include both compound and isolation exercises</li>
                          <li>• Allow adequate rest between training sessions</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="articles" className="mt-6">
                <div className="space-y-4">
                  {articles.map((article) => (
                    <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{article.title}</CardTitle>
                          <Badge className={getTypeColor(article.type)}>
                            {getTypeLabel(article.type)}
                          </Badge>
                        </div>
                        <CardDescription>{article.content}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>{article.viewCount} views</span>
                          <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="comments" className="mt-6">
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <Card key={comment.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-semibold">
                                {comment.userName.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <CardTitle className="text-base">{comment.userName}</CardTitle>
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <span
                                    key={i}
                                    className={`text-sm ${
                                      i < comment.rating ? 'text-yellow-400' : 'text-gray-300'
                                    }`}
                                  >
                                    ★
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">{comment.content}</p>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {/* Add comment form */}
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle>Add Your Comment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rating
                          </label>
                          <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                className="text-2xl text-gray-300 hover:text-yellow-400 transition-colors"
                                onClick={() => {}}
                              >
                                ★
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Comment
                          </label>
                          <textarea
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={4}
                            placeholder="Share your experience with this muscle group..."
                          />
                        </div>
                        <Button className="w-full">
                          Post Comment
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

export default MuscleSidebar