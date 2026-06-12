import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  ArrowLeft, Sparkles, Wand2, Scissors, Type, Palette, Layers,
  RotateCcw, Download, Share2, Send, FileText,
  Sliders, Sun, Contrast, Crop, FlipHorizontal,
  ZoomIn,
  Bot, User, Loader2, Check, X, Plus, Save
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'

// AI Chat messages
interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  status?: 'processing' | 'done'
}

const initialMessages: ChatMessage[] = [
  { id: 1, role: 'assistant', content: '你好！我是维京 AI 创作助手。你可以告诉我想对选中的素材做什么处理，比如：\n\n• 帮我把照片调亮一点\n• 把视频剪成15秒精华片段\n• 用这些照片生成一篇游记\n• 给照片加上复古滤镜\n\n请告诉我你的需求吧！', timestamp: '10:00' },
]

const quickActions = [
  { label: '美化图片', icon: Wand2, prompt: '帮我美化这张照片，让颜色更鲜艳' },
  { label: '裁剪尺寸', icon: Crop, prompt: '帮我把照片裁剪为朋友圈封面尺寸' },
  { label: '添加滤镜', icon: Palette, prompt: '帮我加一个清新风格的滤镜' },
  { label: '剪辑视频', icon: Scissors, prompt: '帮我剪辑成1分钟精彩片段' },
  { label: '添加字幕', icon: Type, prompt: '帮我给视频自动生成字幕' },
  { label: '生成游记', icon: FileText, prompt: '用这些素材帮我写一篇游记' },
]

const editTools = [
  { id: 'brightness', label: '亮度', icon: Sun, min: -100, max: 100, default: 0 },
  { id: 'contrast', label: '对比度', icon: Contrast, min: -100, max: 100, default: 0 },
  { id: 'saturation', label: '饱和度', icon: Palette, min: -100, max: 100, default: 0 },
  { id: 'sharpness', label: '锐度', icon: Sliders, min: 0, max: 100, default: 0 },
]

const filters = [
  { id: 'original', name: '原图', style: '' },
  { id: 'vintage', name: '复古', style: 'sepia(0.4) contrast(1.1)' },
  { id: 'fresh', name: '清新', style: 'saturate(1.3) brightness(1.05)' },
  { id: 'bw', name: '黑白', style: 'grayscale(1)' },
  { id: 'warm', name: '暖调', style: 'sepia(0.2) saturate(1.2) brightness(1.05)' },
  { id: 'cool', name: '冷调', style: 'hue-rotate(20deg) saturate(0.9) brightness(1.02)' },
  { id: 'dramatic', name: '戏剧', style: 'contrast(1.3) saturate(1.1) brightness(0.95)' },
  { id: 'fade', name: '褪色', style: 'contrast(0.85) saturate(0.8) brightness(1.1)' },
]

export default function AIEditor() {
  const navigate = useNavigate()
  const location = useLocation()
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [inputValue, setInputValue] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeTab, setActiveTab] = useState('ai-chat')
  const [editValues, setEditValues] = useState<Record<string, number>>({
    brightness: 0, contrast: 0, saturation: 0, sharpness: 0
  })
  const [activeFilter, setActiveFilter] = useState('original')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Selected items from navigation state or fallback
  const selectedMedia = (location.state as any)?.selectedItems || [
    { id: 1, type: 'image', title: '莱茵河古堡日落', tags: ['莱茵河', '古堡', '日落'], thumbnail: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&h=600&fit=crop' },
    { id: 2, type: 'image', title: '地中海蔚蓝海岸', tags: ['地中海', '海岸', '夏季'], thumbnail: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=800&h=600&fit=crop' },
    { id: 3, type: 'image', title: '阿姆斯特丹运河风光', tags: ['荷兰', '运河', '城市'], thumbnail: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&h=600&fit=crop' },
  ]

  const currentMedia = selectedMedia[currentImageIndex]

  const getFilterStyle = () => {
    const filter = filters.find(f => f.id === activeFilter)
    const base = filter?.style || ''
    const brightness = 1 + editValues.brightness / 200
    const contrast = 1 + editValues.contrast / 200
    const saturation = 1 + editValues.saturation / 200
    return `${base} brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`
  }

  const sendMessage = (text?: string) => {
    const content = text || inputValue
    if (!content.trim()) return

    const userMsg: ChatMessage = {
      id: messages.length + 1,
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, userMsg])
    setInputValue('')
    setIsProcessing(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: getAIResponse(content),
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        status: 'done'
      }
      setMessages(prev => [...prev, assistantMsg])
      setIsProcessing(false)
      
      // Simulate applying some edits
      if (content.includes('亮') || content.includes('鲜艳')) {
        setEditValues(prev => ({ ...prev, brightness: 20, saturation: 25 }))
      }
      if (content.includes('复古') || content.includes('怀旧')) {
        setActiveFilter('vintage')
      }
      if (content.includes('清新')) {
        setActiveFilter('fresh')
      }
      if (content.includes('黑白')) {
        setActiveFilter('bw')
      }
    }, 1500)
  }

  const getAIResponse = (input: string): string => {
    if (input.includes('美化') || input.includes('亮') || input.includes('鲜艳')) {
      return '已为你调整图片参数：\n\n✅ 亮度 +20%\n✅ 饱和度 +25%\n✅ 自动白平衡校正\n\n效果已实时预览在左侧画布中，你可以继续微调参数，或告诉我其他需要调整的地方。'
    }
    if (input.includes('滤镜') || input.includes('复古') || input.includes('清新')) {
      return '已为你应用滤镜效果 🎨\n\n效果已实时预览。你还可以在右侧"手动调整"面板中微调亮度、对比度等参数来获得最佳效果。\n\n需要我换一种风格吗？'
    }
    if (input.includes('裁剪') || input.includes('尺寸')) {
      return '收到！我可以帮你裁剪为以下常用尺寸：\n\n• 朋友圈封面 (1080×608)\n• 正方形 (1080×1080)\n• 手机壁纸 (1080×1920)\n• 公众号封面 (900×383)\n\n请选择一个尺寸，或者告诉我自定义比例。'
    }
    if (input.includes('游记') || input.includes('写')) {
      return '好的，我正在基于你选中的素材生成游记内容...\n\n📝 已生成草稿：\n\n**莱茵河畔的金色黄昏**\n\n当维京长船缓缓驶入莱茵河的心脏地带，两岸的古堡在夕阳中镀上了一层金色。这是我第三次踏上莱茵河之旅，却是第一次被这样的光线所震撼...\n\n需要我继续完善内容或调整写作风格吗？'
    }
    if (input.includes('剪辑') || input.includes('视频')) {
      return '分析完成！我识别到以下精彩片段：\n\n🎬 片段 1: 0:15-0:28 (峡湾远景)\n🎬 片段 2: 1:02-1:18 (日落特写)\n🎬 片段 3: 2:45-3:01 (小镇全景)\n\n是否按照这个方案剪辑？你也可以指定保留的时间段。'
    }
    return '收到你的需求！让我来处理...\n\n我已经分析了你选中的素材，正在为你执行操作。预览效果已更新在左侧画布中。\n\n如果你觉得效果不错，可以点击「保存」；如果需要调整，继续告诉我就好！'
  }

  return (
    <div className="h-screen flex flex-col bg-stone-50 overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 bg-white border-b border-stone-200/80 flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="gap-1.5 text-stone-600 hover:text-stone-800" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4" />
            返回素材库
          </Button>
          <Separator orientation="vertical" className="h-5" />
          <h1 className="text-sm font-medium text-stone-800">AI 创作工作台</h1>
          <Badge variant="outline" className="text-[10px] bg-violet-50 text-violet-700 border-violet-200">
            {selectedMedia.length} 个素材
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8 rounded-lg">
            <RotateCcw className="w-3.5 h-3.5" />
            撤销
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8 rounded-lg">
            <Download className="w-3.5 h-3.5" />
            导出
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-xs h-8 rounded-lg">
            <Share2 className="w-3.5 h-3.5" />
            分享
          </Button>
          <Button size="sm" className="gap-1.5 text-xs h-8 rounded-lg bg-sky-600 hover:bg-sky-700 text-white">
            <Save className="w-3.5 h-3.5" />
            保存
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Canvas / Preview */}
        <div className="flex-1 flex flex-col bg-stone-900/95 relative">
          {/* Canvas area */}
          <div className="flex-1 flex items-center justify-center p-8 relative">
            <div className="relative max-w-full max-h-full rounded-lg overflow-hidden shadow-2xl">
              <img
                src={currentMedia?.thumbnail || 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&h=600&fit=crop'}
                alt={currentMedia?.title || 'Preview'}
                className="max-w-full max-h-[calc(100vh-200px)] object-contain transition-all duration-300"
                style={{ filter: getFilterStyle() }}
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                  <div className="bg-white/95 rounded-xl px-5 py-3 flex items-center gap-3 shadow-xl">
                    <Loader2 className="w-4 h-4 text-violet-600 animate-spin" />
                    <span className="text-sm text-stone-700">AI 处理中...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Bottom: Thumbnail strip */}
          <div className="h-20 bg-stone-900 border-t border-stone-700/50 flex items-center px-4 gap-2 flex-shrink-0">
            {selectedMedia.map((media: any, index: number) => (
              <button
                key={media.id}
                className={`h-14 w-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                  index === currentImageIndex
                    ? 'border-sky-400 shadow-lg shadow-sky-500/30'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <img src={media.thumbnail} alt={media.title} className="w-full h-full object-cover" />
              </button>
            ))}
            <button className="h-14 w-20 rounded-lg border-2 border-dashed border-stone-600 flex items-center justify-center flex-shrink-0 hover:border-stone-500 transition-colors">
              <Plus className="w-5 h-5 text-stone-500" />
            </button>
          </div>
        </div>

        {/* Right: AI Chat + Manual Edit Panel */}
        <div className="w-[420px] bg-white border-l border-stone-200 flex flex-col flex-shrink-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="mx-3 mt-3 bg-stone-100/80 h-9 flex-shrink-0">
              <TabsTrigger value="ai-chat" className="text-xs px-4 gap-1.5 flex-1 data-[state=active]:bg-white">
                <Sparkles className="w-3.5 h-3.5" />
                AI 对话
              </TabsTrigger>
              <TabsTrigger value="manual" className="text-xs px-4 gap-1.5 flex-1 data-[state=active]:bg-white">
                <Sliders className="w-3.5 h-3.5" />
                手动调整
              </TabsTrigger>
            </TabsList>

            {/* AI Chat Tab */}
            <TabsContent value="ai-chat" className="flex-1 flex flex-col m-0 overflow-hidden">
              {/* Messages */}
              <ScrollArea className="flex-1 px-3 py-3">
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.role === 'assistant' && (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-sky-600 text-white rounded-br-sm'
                          : 'bg-stone-100 text-stone-700 rounded-bl-sm'
                      }`}>
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                        <div className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-sky-200' : 'text-stone-400'}`}>
                          {msg.timestamp}
                          {msg.status === 'done' && <Check className="w-3 h-3 inline ml-1" />}
                        </div>
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="flex gap-2 justify-start">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-stone-100 rounded-xl rounded-bl-sm px-3.5 py-2.5">
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-3.5 h-3.5 text-violet-600 animate-spin" />
                          <span className="text-sm text-stone-500">AI 正在思考...</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Quick Actions */}
              <div className="px-3 py-2 border-t border-stone-100 flex-shrink-0">
                <p className="text-[10px] text-stone-400 mb-1.5 font-medium uppercase tracking-wider">快捷指令</p>
                <div className="flex flex-wrap gap-1.5">
                  {quickActions.map((action) => (
                    <button
                      key={action.label}
                      className="flex items-center gap-1 px-2.5 py-1.5 bg-stone-50 hover:bg-violet-50 border border-stone-200 hover:border-violet-200 rounded-lg text-xs text-stone-600 hover:text-violet-700 transition-all"
                      onClick={() => sendMessage(action.prompt)}
                    >
                      <action.icon className="w-3 h-3" />
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-3 border-t border-stone-200 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="告诉 AI 你想怎么处理素材..."
                    className="flex-1 h-10 bg-stone-50 border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <Button
                    size="sm"
                    className="h-10 w-10 p-0 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-lg shadow-md shadow-violet-200"
                    onClick={() => sendMessage()}
                    disabled={isProcessing}
                  >
                    <Send className="w-4 h-4 text-white" />
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Manual Edit Tab */}
            <TabsContent value="manual" className="flex-1 flex flex-col m-0 overflow-hidden">
              <ScrollArea className="flex-1 px-4 py-4">
                <div className="space-y-6">
                  {/* Filters */}
                  <div>
                    <h3 className="text-xs font-semibold text-stone-800 mb-3 uppercase tracking-wider">滤镜效果</h3>
                    <div className="grid grid-cols-4 gap-2">
                      {filters.map((filter) => (
                        <button
                          key={filter.id}
                          className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all ${
                            activeFilter === filter.id
                              ? 'border-sky-400 bg-sky-50 ring-1 ring-sky-200'
                              : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                          }`}
                          onClick={() => setActiveFilter(filter.id)}
                        >
                          <div className="w-full aspect-square rounded-md overflow-hidden bg-stone-100">
                            <img
                              src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=100&h=100&fit=crop"
                              alt={filter.name}
                              className="w-full h-full object-cover"
                              style={{ filter: filter.style || 'none' }}
                            />
                          </div>
                          <span className={`text-[10px] ${activeFilter === filter.id ? 'text-sky-700 font-medium' : 'text-stone-500'}`}>
                            {filter.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Adjustment Sliders */}
                  <div>
                    <h3 className="text-xs font-semibold text-stone-800 mb-3 uppercase tracking-wider">参数调节</h3>
                    <div className="space-y-4">
                      {editTools.map((tool) => (
                        <div key={tool.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <tool.icon className="w-3.5 h-3.5 text-stone-500" />
                              <span className="text-xs text-stone-700">{tool.label}</span>
                            </div>
                            <span className="text-xs text-stone-500 font-mono w-8 text-right">
                              {editValues[tool.id] > 0 ? '+' : ''}{editValues[tool.id]}
                            </span>
                          </div>
                          <Slider
                            value={[editValues[tool.id]]}
                            min={tool.min}
                            max={tool.max}
                            step={1}
                            onValueChange={(val) => setEditValues(prev => ({ ...prev, [tool.id]: val[0] }))}
                            className="w-full"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Transform tools */}
                  <div>
                    <h3 className="text-xs font-semibold text-stone-800 mb-3 uppercase tracking-wider">变换工具</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { icon: Crop, label: '裁剪' },
                        { icon: FlipHorizontal, label: '翻转' },
                        { icon: RotateCcw, label: '旋转' },
                        { icon: ZoomIn, label: '缩放' },
                        { icon: Layers, label: '图层' },
                        { icon: Type, label: '文字' },
                      ].map((tool) => (
                        <button
                          key={tool.label}
                          className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-stone-200 hover:bg-stone-50 hover:border-stone-300 transition-all"
                        >
                          <tool.icon className="w-4 h-4 text-stone-600" />
                          <span className="text-[10px] text-stone-600">{tool.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Current Tags */}
                  <div>
                    <h3 className="text-xs font-semibold text-stone-800 mb-3 uppercase tracking-wider">素材标签</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(currentMedia?.tags || ['莱茵河', '古堡', '日落']).map((tag: string) => (
                        <Badge key={tag} variant="outline" className="text-[10px] bg-stone-50 border-stone-200 text-stone-600 gap-1">
                          {tag}
                          <X className="w-2.5 h-2.5 cursor-pointer hover:text-red-500" />
                        </Badge>
                      ))}
                      <Badge variant="outline" className="text-[10px] border-dashed border-stone-300 text-stone-400 cursor-pointer hover:border-sky-300 hover:text-sky-600 gap-1">
                        <Plus className="w-2.5 h-2.5" />
                        添加标签
                      </Badge>
                    </div>
                  </div>
                </div>
              </ScrollArea>

              {/* Reset button */}
              <div className="p-3 border-t border-stone-200 flex-shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1.5 text-xs"
                  onClick={() => {
                    setEditValues({ brightness: 0, contrast: 0, saturation: 0, sharpness: 0 })
                    setActiveFilter('original')
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重置所有调整
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
