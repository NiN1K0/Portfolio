# 个人作品集网站

这是一个现代化的个人作品集网站，用于展示个人技能、项目作品和联系方式。

## 项目特点

- **响应式设计**：完美适配桌面、平板和手机设备
- **现代化UI**：采用渐变色彩和卡片式布局
- **深色/浅色模式**：支持主题切换，自动适配系统主题偏好
- **交互功能**：包含平滑滚动、动画效果和表单处理
- **易于定制**：清晰的代码结构，便于修改内容

## 文件结构

```
personal-portfolio/
├── index.html          # 主页面文件
├── styles.css          # 样式文件
├── main.js            # JavaScript交互功能
├── images/            # 图片资源文件夹
│   ├── profile-placeholder.jpg  # 个人照片占位符
│   ├── project1.jpg   # 项目1图片
│   ├── project2.jpg   # 项目2图片
│   └── project3.jpg   # 项目3图片
└── README.md          # 项目说明文档
```

## 功能介绍

### 1. 导航功能
- 固定顶部导航栏
- 移动端汉堡菜单
- 平滑滚动到各个部分
- 滚动时导航栏样式变化

### 2. 主要内容区域
- **首页**：包含欢迎信息和行动按钮
- **关于我**：个人介绍和技能展示
- **项目展示**：项目卡片网格布局
- **联系方式**：联系信息和留言表单

### 交互功能
- 项目卡片悬停效果
- 表单提交处理
- 通知消息显示
- 滚动动画效果

### 深色/浅色模式切换
- **CSS变量**：使用CSS自定义属性定义主题颜色
- **一键切换**：导航栏右上角的主题切换按钮
- **本地存储**：记住用户的主题偏好设置
- **系统适配**：自动检测并适配系统的深色模式偏好
- **平滑过渡**：主题切换时的动画效果
- **图标变化**：月亮/太阳图标随主题变化

## 使用方法

### 1. 本地运行

1. 下载或克隆项目到本地
2. 直接在浏览器中打开 `index.html` 文件
3. 或者使用本地服务器（推荐）：

```bash
# 使用Python的HTTP服务器（Python 3）
python -m http.server 8000

# 使用Node.js的http-server
npx http-server
```

### 2. 自定义内容

#### 修改个人信息
在 `index.html` 中修改以下内容：
- 标题和导航栏文字
- 个人介绍文本
- 联系信息（邮箱、电话等）
- 社交媒体链接

#### 更新项目信息
- 替换 `images/` 文件夹中的项目图片
- 修改项目标题、描述和链接
- 可以添加更多项目卡片

#### 自定义样式
在 `styles.css` 中可以修改：
- 颜色主题（主色调、背景色等）
- 字体样式和大小
- 间距和布局
- 动画效果

#### 添加新功能
在 `main.js` 中可以：
- 添加新的交互功能
- 修改表单处理逻辑
- 添加更多动画效果

## 技术栈

- **HTML5**：语义化标签和结构
- **CSS3**：现代CSS特性，包括Flexbox和Grid布局、CSS变量（主题切换）
- **JavaScript (ES6+)**：DOM操作和交互功能、本地存储
- **深色模式**：CSS变量 + JavaScript + localStorage + 系统主题检测
- **响应式设计**：媒体查询和移动优先设计
- **图片资源**：使用Unsplash免费高质量图片

## 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge
- 移动端浏览器

## 性能优化

- 图片懒加载（可扩展）
- CSS和JavaScript文件压缩
- 优化的动画性能
- 移动端触摸优化

## 待改进项目

- [ ] 添加真实的项目图片和链接
- [ ] 集成真实的后端服务（如表单提交）
- 添加多语言支持
- [ ] 集成分析工具
- [ ] SEO优化

## 图片资源

本项目使用以下免费高质量图片资源：

### 个人头像
- 来源：Unsplash (https://unsplash.com/)
- 摄影师：Joseph Gonzalez
- 链接：https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d

### 项目图片
1. **响应式网站项目**
   - 来源：Unsplash
   - 摄影师：Campaign Creators
   - 链接：https://images.unsplash.com/photo-1460925895917-afdab827c52f

2. **任务管理应用项目**
   - 来源：Unsplash
   - 摄影师：Domenico Loia
   - 链接：https://images.unsplash.com/photo-1611224923853-80b023f02d71

3. **电商网站项目**
   - 来源：Unsplash
   - 摄影师：CardMapr.nl
   - 链接：https://images.unsplash.com/photo-1556742049-0cfed4f6a45d

### 其他推荐图片资源网站
- **Unsplash** (https://unsplash.com/) - 最知名的免费高清图片网站
- **Pexels** (https://www.pexels.com/) - 海量高清图片和视频素材
- **Pixabay** (https://pixabay.com/) - 包含照片、插画、矢量图等多种类型
- **StockSnap** (https://stocksnap.io/) - 高质量免费图片，每周更新

所有使用的图片均为免费可商用，无需署名。

## 许可证

此项目为开源项目，可自由使用和修改。

## 联系方式

如果您有任何问题或建议，欢迎通过以下方式联系：
- 邮箱：your.email@example.com
- GitHub：your-github-username

---

**注意**：这是一个基础模板，您需要根据自己的需求进行个性化定制。