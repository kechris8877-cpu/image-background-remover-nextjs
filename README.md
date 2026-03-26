# Image Background Remover - Next.js + Tailwind CSS

基于 Next.js 和 Tailwind CSS 的图像背景移除工具，使用 Remove.bg API 进行背景处理。

## 技术栈

- **前端框架**: Next.js 15
- **UI 框架**: Tailwind CSS
- **语言**: TypeScript
- **API**: Remove.bg API

## 功能特性

- ✅ 图像上传（支持拖放和点击上传）
- ✅ 多文件批量处理
- ✅ 背景移除处理（通过 Remove.bg API）
- ✅ 处理结果预览
- ✅ 结果下载
- ✅ 响应式设计（适配移动端和桌面端）
- ✅ 优雅的 UI/UX 设计

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.local.example` 为 `.env.local` 并配置您的 Remove.bg API Key：

```bash
cp .env.local.example .env.local
```

编辑 `.env.local` 文件：

```env
REMOVE_BG_API_KEY=your_actual_api_key_here
```

### 3. 获取 Remove.bg API Key

1. 访问 [Remove.bg](https://www.remove.bg)
2. 注册账号并登录
3. 进入开发者控制台
4. 创建新的 API Key

### 4. 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 5. 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
image-remover-nextjs/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── remove-background/
│   │   │       └── route.ts          # API 路由
│   │   ├── globals.css               # 全局样式
│   │   ├── layout.tsx                # 根布局
│   │   └── page.tsx                  # 主页面
│   ├── components/
│   │   ├── ImageUploader.tsx         # 图像上传组件
│   │   └── ProcessingResult.tsx      # 处理结果组件
│   └── lib/
├── public/                           # 静态资源
├── next.config.js                    # Next.js 配置
├── tailwind.config.ts                # Tailwind CSS 配置
├── tsconfig.json                     # TypeScript 配置
└── package.json                      # 项目配置
```

## 使用说明

1. **上传图像**：拖放图像到上传区域或点击上传
2. **自动处理**：系统自动调用 Remove.bg API 进行背景移除
3. **查看结果**：在页面上查看原始图像和处理后的图像
4. **下载图像**：点击下载按钮保存处理后的图像

## API 集成

### Remove.bg API

- **端点**: `https://api.remove.bg/v1.0/removebg`
- **认证方式**: API Key
- **支持格式**: PNG, JPG, WebP
- **响应格式**: PNG 图像

### 环境变量

```env
REMOVE_BG_API_KEY=your_api_key_here
```

## 性能优化

- 客户端图像预览
- 并发图像处理
- 响应式加载
- 优化的图像压缩

## 部署

### Vercel

推荐使用 Vercel 部署：

```bash
npm install -g vercel
vercel
```

### 其他平台

也可以部署到 Netlify、Railway、Render 等支持 Next.js 的平台。

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 开发指南

### 添加新功能

1. 在 `src/components/` 中创建新组件
2. 在 `src/app/page.tsx` 中集成组件
3. 在 `src/app/api/` 中添加必要的 API 路由

### 样式定制

编辑 `tailwind.config.ts` 来自定义 Tailwind CSS 配置。

## 故障排除

### API 错误

确保 `.env.local` 文件中的 API Key 正确有效。

### 图像处理失败

检查图像格式是否支持，以及 Remove.bg API 的配额限制。

## 许可证

MIT License

## 贡献

欢迎提交问题和拉取请求！

## 联系方式

如有问题，请创建 Issue 或联系开发者。
