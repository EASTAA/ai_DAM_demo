import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Search, Plus, Edit3, Trash2, Eye, EyeOff,
  Upload, Download, Tag, FolderTree, GitMerge, GitFork,
  MoreHorizontal, ChevronRight, ChevronDown,
  Image, Video, FileText, RefreshCw, Sparkles,
  Settings, BarChart3, AlertCircle, Link2, Ban,
  Waves, Layers, Database, Clock, CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// ===================== Tag Management Data =====================
interface TagNode {
  id: string
  name: string
  level: number
  status: 'active' | 'disabled'
  count: number
  children?: TagNode[]
  expanded?: boolean
}

const tagTree: TagNode[] = [
  {
    id: '1', name: '产品属性', level: 1, status: 'active', count: 1256, expanded: true,
    children: [
      {
        id: '1-1', name: '河轮', level: 2, status: 'active', count: 680, expanded: true,
        children: [
          { id: '1-1-1', name: '2026', level: 3, status: 'active', count: 320, children: [
            { id: '1-1-1-1', name: '莱茵河', level: 4, status: 'active', count: 145 },
            { id: '1-1-1-2', name: '多瑙河', level: 4, status: 'active', count: 98 },
            { id: '1-1-1-3', name: '湄公河', level: 4, status: 'active', count: 77 },
          ]},
          { id: '1-1-2', name: '2027', level: 3, status: 'active', count: 360, children: [
            { id: '1-1-2-1', name: '莱茵河', level: 4, status: 'active', count: 160 },
            { id: '1-1-2-2', name: '尼罗河', level: 4, status: 'active', count: 120 },
            { id: '1-1-2-3', name: '塞纳河', level: 4, status: 'disabled', count: 80 },
          ]},
        ]
      },
      {
        id: '1-2', name: '海轮', level: 2, status: 'active', count: 576, expanded: false,
        children: [
          { id: '1-2-1', name: '2026', level: 3, status: 'active', count: 280 },
          { id: '1-2-2', name: '2027', level: 3, status: 'active', count: 296 },
        ]
      }
    ]
  },
  {
    id: '2', name: '内容主题', level: 1, status: 'active', count: 2340, expanded: false,
    children: [
      { id: '2-1', name: '自然风景', level: 2, status: 'active', count: 890 },
      { id: '2-2', name: '城市景观', level: 2, status: 'active', count: 650 },
      { id: '2-3', name: '人文建筑', level: 2, status: 'active', count: 480 },
      { id: '2-4', name: '美食文化', level: 2, status: 'active', count: 320 },
    ]
  },
  {
    id: '3', name: '用户属性', level: 1, status: 'active', count: 890, expanded: false,
    children: [
      { id: '3-1', name: '老年游', level: 2, status: 'active', count: 345 },
      { id: '3-2', name: '亲子游', level: 2, status: 'active', count: 280 },
      { id: '3-3', name: '蜜月游', level: 2, status: 'active', count: 265 },
    ]
  },
  {
    id: '4', name: '季节时间', level: 1, status: 'active', count: 1560, expanded: false,
    children: [
      { id: '4-1', name: '春季', level: 2, status: 'active', count: 420 },
      { id: '4-2', name: '夏季', level: 2, status: 'active', count: 480 },
      { id: '4-3', name: '秋季', level: 2, status: 'active', count: 380 },
      { id: '4-4', name: '冬季', level: 2, status: 'active', count: 280 },
    ]
  },
]

// ===================== Media Management Data =====================
interface MediaItem {
  id: number
  title: string
  type: 'image' | 'video' | 'text'
  tags: string[]
  status: 'published' | 'draft' | 'pending' | 'rejected'
  uploadDate: string
  size: string
  uploader: string
  autoTagStatus: 'done' | 'pending' | 'failed'
  thumbnail: string
}

const mediaList: MediaItem[] = [
  { id: 1, title: '莱茵河古堡日落.jpg', type: 'image', tags: ['莱茵河', '古堡', '日落', '河轮', '2026'], status: 'published', uploadDate: '2026-05-26', size: '4.2 MB', uploader: '运营组-张三', autoTagStatus: 'done', thumbnail: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=80&h=80&fit=crop' },
  { id: 2, title: '挪威峡湾航行纪录.mp4', type: 'video', tags: ['挪威', '峡湾', '航行', '海轮'], status: 'published', uploadDate: '2026-05-25', size: '128 MB', uploader: '内容组-李四', autoTagStatus: 'done', thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop' },
  { id: 3, title: '地中海蔚蓝海岸全景.jpg', type: 'image', tags: ['地中海', '海岸', '夏季'], status: 'pending', uploadDate: '2026-05-25', size: '5.8 MB', uploader: '运营组-张三', autoTagStatus: 'pending', thumbnail: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=80&h=80&fit=crop' },
  { id: 4, title: '维京邮轮美食攻略.docx', type: 'text', tags: ['美食', '邮轮餐厅', '攻略'], status: 'published', uploadDate: '2026-05-24', size: '2.1 MB', uploader: '内容组-王五', autoTagStatus: 'done', thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=80&h=80&fit=crop' },
  { id: 5, title: '阿姆斯特丹运河黄昏.jpg', type: 'image', tags: ['荷兰', '运河', '城市', '人文'], status: 'draft', uploadDate: '2026-05-23', size: '3.6 MB', uploader: '运营组-赵六', autoTagStatus: 'done', thumbnail: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=80&h=80&fit=crop' },
  { id: 6, title: '北极光延时摄影.mp4', type: 'video', tags: ['北极光', '挪威', '冬季'], status: 'published', uploadDate: '2026-05-22', size: '256 MB', uploader: '内容组-李四', autoTagStatus: 'done', thumbnail: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=80&h=80&fit=crop' },
  { id: 7, title: '科隆大教堂全景.jpg', type: 'image', tags: ['德国', '教堂', '建筑'], status: 'rejected', uploadDate: '2026-05-21', size: '6.2 MB', uploader: '运营组-张三', autoTagStatus: 'failed', thumbnail: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=80&h=80&fit=crop' },
  { id: 8, title: '邮轮甲板日出.jpg', type: 'image', tags: ['邮轮', '甲板', '日出', '海轮'], status: 'published', uploadDate: '2026-05-20', size: '4.8 MB', uploader: '内容组-王五', autoTagStatus: 'done', thumbnail: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=80&h=80&fit=crop' },
]

// Tag relation rules mock data
const tagRelations = [
  { id: 1, source: '莱茵河', type: 'associate' as const, targets: ['德国', '法国', '荷兰', '瑞士'], status: 'active' },
  { id: 2, source: '多瑙河', type: 'associate' as const, targets: ['匈牙利', '奥地利', '德国'], status: 'active' },
  { id: 3, source: '自然风景', type: 'exclusive' as const, targets: ['城市景观'], status: 'active' },
  { id: 4, source: '河轮', type: 'exclusive' as const, targets: ['海轮'], status: 'active' },
  { id: 5, source: '挪威', type: 'associate' as const, targets: ['峡湾', '北极光', '冬季'], status: 'active' },
]

export default function AdminPanel() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState<'media' | 'tags' | 'relations'>('media')
  const [tagTreeState, setTagTreeState] = useState<TagNode[]>(tagTree)
  const [selectedMediaIds, setSelectedMediaIds] = useState<number[]>([])
  const [mediaFilter, setMediaFilter] = useState({ type: 'all', status: 'all' })
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddTagDialog, setShowAddTagDialog] = useState(false)
  const [showAddRelationDialog, setShowAddRelationDialog] = useState(false)

  // Toggle tag tree expansion
  const toggleExpand = (nodeId: string) => {
    const toggle = (nodes: TagNode[]): TagNode[] => {
      return nodes.map(node => {
        if (node.id === nodeId) {
          return { ...node, expanded: !node.expanded }
        }
        if (node.children) {
          return { ...node, children: toggle(node.children) }
        }
        return node
      })
    }
    setTagTreeState(toggle(tagTreeState))
  }

  // Filtered media
  const filteredMedia = mediaList.filter(item => {
    const matchesType = mediaFilter.type === 'all' || item.type === mediaFilter.type
    const matchesStatus = mediaFilter.status === 'all' || item.status === mediaFilter.status
    const matchesSearch = searchQuery === '' || item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.tags.some(t => t.includes(searchQuery))
    return matchesType && matchesStatus && matchesSearch
  })

  const toggleMediaSelect = (id: number) => {
    setSelectedMediaIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published': return <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px]">已发布</Badge>
      case 'draft': return <Badge className="bg-stone-50 text-stone-600 border-stone-200 text-[10px]">草稿</Badge>
      case 'pending': return <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[10px]">待审核</Badge>
      case 'rejected': return <Badge className="bg-red-50 text-red-600 border-red-200 text-[10px]">已拒绝</Badge>
      default: return null
    }
  }

  const getAutoTagBadge = (status: string) => {
    switch (status) {
      case 'done': return <span className="flex items-center gap-1 text-[10px] text-emerald-600"><CheckCircle2 className="w-3 h-3" />已打标</span>
      case 'pending': return <span className="flex items-center gap-1 text-[10px] text-amber-600"><Clock className="w-3 h-3" />打标中</span>
      case 'failed': return <span className="flex items-center gap-1 text-[10px] text-red-500"><AlertCircle className="w-3 h-3" />失败</span>
      default: return null
    }
  }

  // Render tag tree
  const renderTagTree = (nodes: TagNode[], depth: number = 0) => {
    return nodes.map(node => (
      <div key={node.id}>
        <div
          className={`flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-stone-50 cursor-pointer group transition-colors ${depth === 0 ? 'font-medium' : ''}`}
          style={{ paddingLeft: `${depth * 20 + 12}px` }}
        >
          {node.children && node.children.length > 0 ? (
            <button className="w-4 h-4 flex items-center justify-center" onClick={() => toggleExpand(node.id)}>
              {node.expanded ? <ChevronDown className="w-3.5 h-3.5 text-stone-400" /> : <ChevronRight className="w-3.5 h-3.5 text-stone-400" />}
            </button>
          ) : (
            <div className="w-4 h-4 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-stone-300" />
            </div>
          )}
          
          <span className={`text-sm flex-1 ${node.status === 'disabled' ? 'text-stone-400 line-through' : 'text-stone-700'}`}>
            {node.name}
          </span>
          
          <span className="text-[10px] text-stone-400 font-mono">{node.count}</span>
          
          {node.status === 'disabled' && (
            <Badge variant="outline" className="text-[9px] px-1 py-0 text-stone-400 border-stone-200">禁用</Badge>
          )}
          
          <div className="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 transition-opacity">
            <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-stone-200">
              <Edit3 className="w-3 h-3 text-stone-500" />
            </button>
            <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-stone-200">
              <Plus className="w-3 h-3 text-stone-500" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-stone-200">
                  <MoreHorizontal className="w-3 h-3 text-stone-500" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36">
                <DropdownMenuItem className="text-xs gap-2">
                  {node.status === 'active' ? <><EyeOff className="w-3 h-3" /> 禁用标签</> : <><Eye className="w-3 h-3" /> 启用标签</>}
                </DropdownMenuItem>
                <DropdownMenuItem className="text-xs gap-2"><GitMerge className="w-3 h-3" /> 合并到...</DropdownMenuItem>
                <DropdownMenuItem className="text-xs gap-2"><GitFork className="w-3 h-3" /> 拆分标签</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-xs gap-2 text-red-600"><Trash2 className="w-3 h-3" /> 删除标签</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        {node.expanded && node.children && renderTagTree(node.children, depth + 1)}
      </div>
    ))
  }

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-stone-200 flex flex-col flex-shrink-0">
        <div className="h-14 flex items-center px-4 border-b border-stone-100 gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-600 to-indigo-700 flex items-center justify-center">
            <Waves className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-800 leading-tight">Viking Admin</p>
            <p className="text-[10px] text-stone-400">运营管理后台</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <button
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeSection === 'media' ? 'bg-sky-50 text-sky-700 font-medium' : 'text-stone-600 hover:bg-stone-50'}`}
            onClick={() => setActiveSection('media')}
          >
            <Database className="w-4 h-4" />
            素材管理
          </button>
          <button
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeSection === 'tags' ? 'bg-sky-50 text-sky-700 font-medium' : 'text-stone-600 hover:bg-stone-50'}`}
            onClick={() => setActiveSection('tags')}
          >
            <FolderTree className="w-4 h-4" />
            标签体系
          </button>
          <button
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${activeSection === 'relations' ? 'bg-sky-50 text-sky-700 font-medium' : 'text-stone-600 hover:bg-stone-50'}`}
            onClick={() => setActiveSection('relations')}
          >
            <Link2 className="w-4 h-4" />
            关联规则
          </button>
          
          <Separator className="my-2" />
          
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-stone-600 hover:bg-stone-50">
            <BarChart3 className="w-4 h-4" />
            数据统计
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-stone-600 hover:bg-stone-50">
            <Sparkles className="w-4 h-4" />
            AI 打标配置
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-stone-600 hover:bg-stone-50">
            <Settings className="w-4 h-4" />
            系统设置
          </button>
        </nav>

        <div className="p-3 border-t border-stone-100">
          <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs" onClick={() => navigate('/')}>
            <ArrowLeft className="w-3.5 h-3.5" />
            返回用户端
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-white border-b border-stone-200 flex items-center justify-between px-6 flex-shrink-0">
          <h1 className="text-base font-semibold text-stone-800">
            {activeSection === 'media' && '素材管理'}
            {activeSection === 'tags' && '标签体系管理'}
            {activeSection === 'relations' && '标签关联规则'}
          </h1>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
              V
            </div>
            <span className="text-sm text-stone-600">运营管理员</span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {/* ===================== Media Management Section ===================== */}
          {activeSection === 'media' && (
            <div className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: '总素材', value: '12,458', change: '+126 本周', color: 'from-sky-500 to-blue-600', icon: Layers },
                  { label: '待审核', value: '23', change: '需处理', color: 'from-amber-500 to-orange-500', icon: Clock },
                  { label: '自动打标完成率', value: '96.2%', change: '↑2.1%', color: 'from-emerald-500 to-teal-600', icon: Sparkles },
                  { label: '活跃标签', value: '1,847', change: '4 类', color: 'from-violet-500 to-purple-600', icon: Tag },
                ].map(stat => (
                  <Card key={stat.label} className="p-4 border-stone-200/80">
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <stat.icon className="w-4.5 h-4.5 text-white" />
                      </div>
                      <span className="text-[10px] text-stone-400">{stat.change}</span>
                    </div>
                    <p className="text-xl font-bold text-stone-800">{stat.value}</p>
                    <p className="text-xs text-stone-500 mt-0.5">{stat.label}</p>
                  </Card>
                ))}
              </div>

              {/* Toolbar */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <Input
                    placeholder="搜索素材名称或标签..."
                    className="pl-9 h-9 bg-white border-stone-200 rounded-lg text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <Select value={mediaFilter.type} onValueChange={(v) => setMediaFilter(p => ({ ...p, type: v }))}>
                  <SelectTrigger className="w-28 h-9 text-xs bg-white">
                    <SelectValue placeholder="类型" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部类型</SelectItem>
                    <SelectItem value="image">图片</SelectItem>
                    <SelectItem value="video">视频</SelectItem>
                    <SelectItem value="text">图文</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={mediaFilter.status} onValueChange={(v) => setMediaFilter(p => ({ ...p, status: v }))}>
                  <SelectTrigger className="w-28 h-9 text-xs bg-white">
                    <SelectValue placeholder="状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="published">已发布</SelectItem>
                    <SelectItem value="draft">草稿</SelectItem>
                    <SelectItem value="pending">待审核</SelectItem>
                    <SelectItem value="rejected">已拒绝</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex-1" />
                
                {selectedMediaIds.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-stone-500">已选 {selectedMediaIds.length} 项</span>
                    <Button size="sm" variant="outline" className="h-8 text-xs gap-1.5"><Tag className="w-3 h-3" />批量打标</Button>
                    <Button size="sm" variant="outline" className="h-8 text-xs gap-1.5 text-red-600 hover:text-red-700"><Trash2 className="w-3 h-3" />删除</Button>
                  </div>
                )}
                
                <Button size="sm" className="h-9 gap-1.5 text-xs bg-sky-600 hover:bg-sky-700">
                  <Upload className="w-3.5 h-3.5" />
                  上传素材
                </Button>
                <Button size="sm" variant="outline" className="h-9 gap-1.5 text-xs">
                  <Download className="w-3.5 h-3.5" />
                  导出
                </Button>
              </div>

              {/* Media Table */}
              <Card className="border-stone-200/80 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-stone-100 bg-stone-50/50">
                        <th className="py-2.5 px-3 text-left w-8">
                          <input type="checkbox" className="rounded border-stone-300" onChange={(e) => {
                            if (e.target.checked) setSelectedMediaIds(filteredMedia.map(m => m.id))
                            else setSelectedMediaIds([])
                          }} />
                        </th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">素材</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">类型</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">标签</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">状态</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">AI 打标</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">上传者</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500">日期</th>
                        <th className="py-2.5 px-3 text-left text-xs font-medium text-stone-500 w-16">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMedia.map(item => (
                        <tr key={item.id} className={`border-b border-stone-50 hover:bg-sky-50/30 transition-colors ${selectedMediaIds.includes(item.id) ? 'bg-sky-50/50' : ''}`}>
                          <td className="py-2.5 px-3">
                            <input type="checkbox" className="rounded border-stone-300" checked={selectedMediaIds.includes(item.id)} onChange={() => toggleMediaSelect(item.id)} />
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center gap-2.5">
                              <img src={item.thumbnail} alt="" className="w-9 h-9 rounded-md object-cover bg-stone-100" />
                              <span className="text-xs font-medium text-stone-700 truncate max-w-[180px]">{item.title}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center gap-1">
                              {item.type === 'image' && <Image className="w-3 h-3 text-sky-500" />}
                              {item.type === 'video' && <Video className="w-3 h-3 text-violet-500" />}
                              {item.type === 'text' && <FileText className="w-3 h-3 text-amber-500" />}
                              <span className="text-xs text-stone-500">{item.type === 'image' ? '图片' : item.type === 'video' ? '视频' : '图文'}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                              {item.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-stone-100 text-stone-600 rounded">{tag}</span>
                              ))}
                              {item.tags.length > 3 && <span className="text-[10px] text-stone-400">+{item.tags.length - 3}</span>}
                            </div>
                          </td>
                          <td className="py-2.5 px-3">{getStatusBadge(item.status)}</td>
                          <td className="py-2.5 px-3">{getAutoTagBadge(item.autoTagStatus)}</td>
                          <td className="py-2.5 px-3 text-xs text-stone-500">{item.uploader}</td>
                          <td className="py-2.5 px-3 text-xs text-stone-400">{item.uploadDate}</td>
                          <td className="py-2.5 px-3">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button className="w-6 h-6 rounded hover:bg-stone-100 flex items-center justify-center">
                                  <MoreHorizontal className="w-3.5 h-3.5 text-stone-400" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-32">
                                <DropdownMenuItem className="text-xs gap-2"><Edit3 className="w-3 h-3" />编辑</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs gap-2"><Tag className="w-3 h-3" />打标签</DropdownMenuItem>
                                <DropdownMenuItem className="text-xs gap-2"><RefreshCw className="w-3 h-3" />重新打标</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-xs gap-2 text-red-600"><Trash2 className="w-3 h-3" />删除</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* ===================== Tag Management Section ===================== */}
          {activeSection === 'tags' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <Input placeholder="搜索标签..." className="pl-9 h-9 bg-white border-stone-200 rounded-lg text-sm" />
                </div>
                <div className="flex-1" />
                <Button size="sm" variant="outline" className="h-9 gap-1.5 text-xs">
                  <Upload className="w-3.5 h-3.5" />
                  批量导入
                </Button>
                <Button size="sm" variant="outline" className="h-9 gap-1.5 text-xs">
                  <Download className="w-3.5 h-3.5" />
                  导出体系
                </Button>
                <Button size="sm" className="h-9 gap-1.5 text-xs bg-sky-600 hover:bg-sky-700" onClick={() => setShowAddTagDialog(true)}>
                  <Plus className="w-3.5 h-3.5" />
                  新增标签
                </Button>
              </div>

              {/* Tag Tree */}
              <Card className="border-stone-200/80">
                <div className="p-3 border-b border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FolderTree className="w-4 h-4 text-stone-500" />
                    <span className="text-sm font-medium text-stone-700">标签层级结构</span>
                    <Badge variant="outline" className="text-[10px]">4 大分类 · 1,847 个标签</Badge>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] text-stone-500">全部展开</Button>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] text-stone-500">全部折叠</Button>
                  </div>
                </div>
                <ScrollArea className="max-h-[560px]">
                  <div className="p-2">
                    {renderTagTree(tagTreeState)}
                  </div>
                </ScrollArea>
              </Card>
            </div>
          )}

          {/* ===================== Relation Rules Section ===================== */}
          {activeSection === 'relations' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex items-center gap-3">
                <Tabs defaultValue="all" className="flex-1">
                  <TabsList className="bg-stone-100/80 h-8">
                    <TabsTrigger value="all" className="text-xs px-3 data-[state=active]:bg-white">全部规则</TabsTrigger>
                    <TabsTrigger value="associate" className="text-xs px-3 gap-1 data-[state=active]:bg-white">
                      <Link2 className="w-3 h-3" />关联
                    </TabsTrigger>
                    <TabsTrigger value="exclusive" className="text-xs px-3 gap-1 data-[state=active]:bg-white">
                      <Ban className="w-3 h-3" />互斥
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
                <Button size="sm" className="h-9 gap-1.5 text-xs bg-sky-600 hover:bg-sky-700" onClick={() => setShowAddRelationDialog(true)}>
                  <Plus className="w-3.5 h-3.5" />
                  新增规则
                </Button>
              </div>

              {/* Rules List */}
              <div className="space-y-3">
                {tagRelations.map(rule => (
                  <Card key={rule.id} className="p-4 border-stone-200/80 hover:shadow-sm transition-shadow">
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${rule.type === 'associate' ? 'bg-emerald-50' : 'bg-red-50'}`}>
                        {rule.type === 'associate' ? <Link2 className="w-4 h-4 text-emerald-600" /> : <Ban className="w-4 h-4 text-red-500" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Badge className="bg-sky-50 text-sky-700 border-sky-200 text-xs">{rule.source}</Badge>
                          <span className="text-xs text-stone-400">
                            {rule.type === 'associate' ? '→ 自动关联' : '⊘ 互斥'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {rule.targets.map(t => (
                              <Badge key={t} variant="outline" className="text-xs border-stone-200 text-stone-600">{t}</Badge>
                            ))}
                          </div>
                        </div>
                        <p className="text-[11px] text-stone-400">
                          {rule.type === 'associate' 
                            ? `选择「${rule.source}」时自动添加关联标签` 
                            : `「${rule.source}」与「${rule.targets.join('」「')}」不能同时选中`}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Switch defaultChecked className="scale-75" />
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="w-7 h-7 rounded hover:bg-stone-100 flex items-center justify-center">
                              <MoreHorizontal className="w-4 h-4 text-stone-400" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-28">
                            <DropdownMenuItem className="text-xs gap-2"><Edit3 className="w-3 h-3" />编辑</DropdownMenuItem>
                            <DropdownMenuItem className="text-xs gap-2 text-red-600"><Trash2 className="w-3 h-3" />删除</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Tag Dialog */}
      <Dialog open={showAddTagDialog} onOpenChange={setShowAddTagDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base">新增标签</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label className="text-xs">标签名称</Label>
              <Input placeholder="输入标签名称" className="h-9 text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">父级分类</Label>
              <Select>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="选择父级标签" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">产品属性</SelectItem>
                  <SelectItem value="2">内容主题</SelectItem>
                  <SelectItem value="3">用户属性</SelectItem>
                  <SelectItem value="4">季节时间</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-xs">启用状态</Label>
              <Switch defaultChecked />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setShowAddTagDialog(false)}>取消</Button>
            <Button size="sm" className="bg-sky-600 hover:bg-sky-700" onClick={() => setShowAddTagDialog(false)}>确认创建</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Relation Dialog */}
      <Dialog open={showAddRelationDialog} onOpenChange={setShowAddRelationDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base">新增关联规则</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label className="text-xs">规则类型</Label>
              <Select>
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue placeholder="选择规则类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="associate">关联关系</SelectItem>
                  <SelectItem value="exclusive">互斥关系</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs">源标签</Label>
              <Input placeholder="选择或输入标签" className="h-9 text-sm" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">目标标签（多选）</Label>
              <Input placeholder="输入标签，逗号分隔" className="h-9 text-sm" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setShowAddRelationDialog(false)}>取消</Button>
            <Button size="sm" className="bg-sky-600 hover:bg-sky-700" onClick={() => setShowAddRelationDialog(false)}>确认创建</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
