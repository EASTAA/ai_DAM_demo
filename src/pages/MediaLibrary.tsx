import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Search, Filter, Grid3x3, List, Upload, Clock, Tag, 
  Image, Video, FileText, Download, Share2,
  ChevronDown, Sparkles, Compass, Ship, Mountain, Waves,
  Camera, MapPin, Heart, Eye, FolderOpen
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock data for media items
const mediaItems = [
  { id: 1, type: 'image', title: '莱茵河古堡日落', tags: ['莱茵河', '古堡', '日落', '河轮'], date: '2026-03-15', views: 1240, likes: 89, thumbnail: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=300&fit=crop' },
  { id: 2, type: 'video', title: '挪威峡湾航行纪录', tags: ['挪威', '峡湾', '航行', '海轮'], date: '2026-03-12', views: 3420, likes: 256, thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', duration: '5:32' },
  { id: 3, type: 'image', title: '地中海蔚蓝海岸', tags: ['地中海', '海岸', '夏季', '风景'], date: '2026-03-10', views: 890, likes: 67, thumbnail: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop' },
  { id: 4, type: 'text', title: '维京邮轮美食攻略', tags: ['美食', '邮轮餐厅', '西餐', '攻略'], date: '2026-03-08', views: 2100, likes: 178, thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop' },
  { id: 5, type: 'image', title: '阿姆斯特丹运河风光', tags: ['荷兰', '运河', '城市', '人文'], date: '2026-03-05', views: 1560, likes: 102, thumbnail: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=400&h=300&fit=crop' },
  { id: 6, type: 'video', title: '北极光延时摄影', tags: ['北极光', '挪威', '延时', '冬季'], date: '2026-02-28', views: 5680, likes: 432, thumbnail: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=400&h=300&fit=crop', duration: '2:15' },
  { id: 7, type: 'image', title: '科隆大教堂全景', tags: ['德国', '教堂', '建筑', '人文'], date: '2026-02-25', views: 980, likes: 56, thumbnail: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=400&h=300&fit=crop' },
  { id: 8, type: 'image', title: '邮轮甲板夕阳', tags: ['邮轮', '甲板', '夕阳', '海轮'], date: '2026-02-20', views: 2340, likes: 198, thumbnail: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=400&h=300&fit=crop' },
  { id: 9, type: 'video', title: '维也纳音乐之夜', tags: ['维也纳', '音乐', '文化', '河轮'], date: '2026-02-18', views: 1890, likes: 145, thumbnail: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop', duration: '8:45' },
  { id: 10, type: 'image', title: '冰川湾近景', tags: ['冰川', '阿拉斯加', '自然', '海轮'], date: '2026-02-15', views: 4200, likes: 312, thumbnail: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=400&h=300&fit=crop' },
  { id: 11, type: 'text', title: '北欧冬季穿搭指南', tags: ['北欧', '冬季', '穿搭', '攻略'], date: '2026-02-10', views: 3100, likes: 245, thumbnail: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400&h=300&fit=crop' },
  { id: 12, type: 'image', title: '布达佩斯链桥夜景', tags: ['匈牙利', '布达佩斯', '夜景', '建筑'], date: '2026-02-05', views: 1670, likes: 134, thumbnail: 'https://images.unsplash.com/photo-1549567674-2e5cadb3e05c?w=400&h=300&fit=crop' },
]

const tagCategories = [
  { name: '航线类型', icon: Ship, tags: ['河轮', '海轮'] },
  { name: '目的地', icon: MapPin, tags: ['莱茵河', '地中海', '挪威', '北欧', '阿拉斯加'] },
  { name: '主题', icon: Compass, tags: ['自然风景', '城市景观', '人文建筑', '美食', '文化'] },
  { name: '季节', icon: Mountain, tags: ['春季', '夏季', '秋季', '冬季'] },
]

export default function MediaLibrary() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedItems, setSelectedItems] = useState<number[]>([])
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [contentType, setContentType] = useState('all')
  const [showTagPanel, setShowTagPanel] = useState(true)

  const filteredItems = mediaItems.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.includes(searchQuery))
    const matchesType = contentType === 'all' || item.type === contentType
    const matchesFilter = !activeFilter || item.tags.includes(activeFilter)
    return matchesSearch && matchesType && matchesFilter
  })

  const toggleSelect = (id: number) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const handleAIProcess = () => {
    navigate('/editor', { state: { selectedItems: selectedItems.map(id => mediaItems.find(m => m.id === id)) } })
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-stone-200/60">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-600 to-indigo-700 flex items-center justify-center">
              <Waves className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-stone-800 tracking-tight">Viking Media Hub</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2 text-stone-600 border-stone-200">
              <Upload className="w-4 h-4" />
              上传素材
            </Button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
              V
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 py-6">
        {/* Search & Filter Bar */}
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
              <Input
                placeholder="搜索素材... 试试「适合老年人的邮轮航线」或「莱茵河风景照片」"
                className="pl-11 h-11 bg-white border-stone-200 rounded-xl text-sm placeholder:text-stone-400 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button size="sm" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 px-3 bg-sky-600 hover:bg-sky-700 text-white rounded-lg gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                AI 语义搜索
              </Button>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className={`gap-2 rounded-lg ${showTagPanel ? 'bg-sky-50 border-sky-200 text-sky-700' : 'text-stone-600'}`}
              onClick={() => setShowTagPanel(!showTagPanel)}
            >
              <Tag className="w-4 h-4" />
              标签筛选
            </Button>
            <Button variant="outline" size="sm" className="gap-2 rounded-lg text-stone-600">
              <Filter className="w-4 h-4" />
              高级筛选
            </Button>
          </div>

          {/* Tag Filter Panel */}
          {showTagPanel && (
            <div className="bg-white rounded-xl border border-stone-200/80 p-4 mb-4 animate-in slide-in-from-top-2 duration-200">
              <div className="grid grid-cols-4 gap-4">
                {tagCategories.map((category) => (
                  <div key={category.name}>
                    <div className="flex items-center gap-1.5 mb-2">
                      <category.icon className="w-3.5 h-3.5 text-stone-500" />
                      <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">{category.name}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {category.tags.map(tag => (
                        <Badge
                          key={tag}
                          variant={activeFilter === tag ? 'default' : 'outline'}
                          className={`cursor-pointer text-xs transition-all ${
                            activeFilter === tag 
                              ? 'bg-sky-600 hover:bg-sky-700 text-white border-sky-600' 
                              : 'hover:bg-sky-50 hover:border-sky-200 hover:text-sky-700 border-stone-200 text-stone-600'
                          }`}
                          onClick={() => setActiveFilter(activeFilter === tag ? null : tag)}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Content Type Tabs & View Controls */}
          <div className="flex items-center justify-between">
            <Tabs value={contentType} onValueChange={setContentType}>
              <TabsList className="bg-stone-100/80 h-9">
                <TabsTrigger value="all" className="text-xs px-3 data-[state=active]:bg-white">全部</TabsTrigger>
                <TabsTrigger value="image" className="text-xs px-3 gap-1.5 data-[state=active]:bg-white">
                  <Image className="w-3.5 h-3.5" /> 图片
                </TabsTrigger>
                <TabsTrigger value="video" className="text-xs px-3 gap-1.5 data-[state=active]:bg-white">
                  <Video className="w-3.5 h-3.5" /> 视频
                </TabsTrigger>
                <TabsTrigger value="text" className="text-xs px-3 gap-1.5 data-[state=active]:bg-white">
                  <FileText className="w-3.5 h-3.5" /> 图文
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex items-center gap-3">
              {selectedItems.length > 0 && (
                <div className="flex items-center gap-2 animate-in fade-in duration-200">
                  <span className="text-xs text-stone-500">已选 <span className="font-semibold text-sky-600">{selectedItems.length}</span> 项</span>
                  <Button size="sm" className="h-8 px-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-lg gap-1.5 text-xs shadow-md shadow-violet-200" onClick={handleAIProcess}>
                    <Sparkles className="w-3.5 h-3.5" />
                    AI 处理
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 px-3 rounded-lg gap-1.5 text-xs" onClick={() => setSelectedItems([])}>
                    取消选择
                  </Button>
                </div>
              )}
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8 rounded-lg text-stone-600">
                    <Clock className="w-3.5 h-3.5" />
                    最新上传
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>最新上传</DropdownMenuItem>
                  <DropdownMenuItem>最多点赞</DropdownMenuItem>
                  <DropdownMenuItem>最多浏览</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="flex items-center bg-stone-100 rounded-lg p-0.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-7 w-7 p-0 rounded-md ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3x3 className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-7 w-7 p-0 rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Media Grid */}
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'}`}>
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className={`group relative overflow-hidden rounded-xl border transition-all duration-200 cursor-pointer ${
                selectedItems.includes(item.id)
                  ? 'ring-2 ring-sky-500 border-sky-300 shadow-lg shadow-sky-100'
                  : 'border-stone-200/80 hover:shadow-lg hover:shadow-stone-200/50 hover:border-stone-300'
              }`}
              onClick={() => toggleSelect(item.id)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                
                {/* Selection indicator */}
                <div className={`absolute top-2.5 left-2.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedItems.includes(item.id)
                    ? 'bg-sky-500 border-sky-500 scale-100'
                    : 'border-white/80 bg-black/20 scale-0 group-hover:scale-100'
                }`}>
                  {selectedItems.includes(item.id) && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>

                {/* Type badge */}
                <div className="absolute top-2.5 right-2.5">
                  {item.type === 'video' && (
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
                      <Video className="w-3 h-3" />
                      {item.duration}
                    </div>
                  )}
                  {item.type === 'text' && (
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
                      <FileText className="w-3 h-3" />
                      图文
                    </div>
                  )}
                </div>

                {/* Bottom actions on hover */}
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm" onClick={(e) => { e.stopPropagation() }}>
                    <Heart className="w-3.5 h-3.5 text-stone-600" />
                  </button>
                  <button className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm" onClick={(e) => { e.stopPropagation() }}>
                    <Download className="w-3.5 h-3.5 text-stone-600" />
                  </button>
                  <button className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm" onClick={(e) => { e.stopPropagation() }}>
                    <Share2 className="w-3.5 h-3.5 text-stone-600" />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <h3 className="text-sm font-medium text-stone-800 truncate mb-1.5">{item.title}</h3>
                <div className="flex flex-wrap gap-1 mb-2">
                  {item.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-stone-100 text-stone-500 rounded">
                      {tag}
                    </span>
                  ))}
                  {item.tags.length > 3 && (
                    <span className="text-[10px] px-1.5 py-0.5 text-stone-400">+{item.tags.length - 3}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-400">
                  <span>{item.date}</span>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-0.5"><Eye className="w-3 h-3" />{item.views}</span>
                    <span className="flex items-center gap-0.5"><Heart className="w-3 h-3" />{item.likes}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-4 gap-4">
          {[
            { label: '总素材量', value: '12,458', icon: FolderOpen, color: 'from-sky-500 to-blue-600' },
            { label: '图片素材', value: '8,234', icon: Camera, color: 'from-emerald-500 to-teal-600' },
            { label: '视频素材', value: '2,156', icon: Video, color: 'from-violet-500 to-purple-600' },
            { label: '图文内容', value: '2,068', icon: FileText, color: 'from-amber-500 to-orange-600' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl border border-stone-200/80 p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-lg font-bold text-stone-800">{stat.value}</p>
                <p className="text-xs text-stone-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
