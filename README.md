# React 登录页面组件

一个现代化、美观的 React 登录页面组件，包含完整的表单验证和响应式设计。

## ✨ 功能特性

- 🎨 **现代化 UI 设计** - 渐变背景、玻璃态效果、流畅动画
- 📱 **响应式布局** - 完美适配桌面和移动设备
- ✅ **表单验证** - 邮箱格式验证、密码长度验证
- 👁️ **密码显示切换** - 可切换密码的显示/隐藏
- 🔄 **加载状态** - 登录按钮加载动画
- 🎯 **第三方登录** - 预设 Google 和 GitHub 登录按钮
- ♿ **无障碍支持** - 语义化标签和 ARIA 属性
- 🎪 **动画效果** - 入场动画、悬浮效果、错误抖动

## 📦 项目结构

```
react-login-page/
├── public/
│   └── index.html          # HTML 模板
├── src/
│   ├── components/
│   │   ├── LoginPage.jsx   # 登录页面组件
│   │   └── LoginPage.css   # 样式文件
│   ├── App.jsx             # 应用入口
│   └── index.jsx           # React 渲染入口
├── package.json
└── README.md
```

## 🚀 快速开始

### 安装依赖

```bash
cd react-login-page
npm install
```

### 启动开发服务器

```bash
npm start
```

应用将在 [http://localhost:3000](http://localhost:3000) 运行。

## 📖 使用方法

### 基本使用

```jsx
import LoginPage from './components/LoginPage';

function App() {
  const handleLogin = (userData) => {
    console.log('用户登录:', userData);
    // 处理登录逻辑
  };

  return <LoginPage onLogin={handleLogin} />;
}
```

### Props

| 属性 | 类型 | 说明 |
|------|------|------|
| `onLogin` | `function` | 登录成功回调，接收 `{ email }` 参数 |

## 🎨 自定义样式

### 修改主题颜色

编辑 `LoginPage.css` 中的渐变定义：

```css
/* 主渐变色 */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* 修改为你喜欢的颜色 */
background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
```

### 修改按钮样式

```css
.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* 自定义你的按钮样式 */
}
```

## 🔧 集成后端 API

修改 `LoginPage.jsx` 中的 `handleSubmit` 函数：

```jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!validateForm()) return;
  
  setIsLoading(true);
  
  try {
    // 替换为实际的 API 调用
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      }),
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // 登录成功
      if (onLogin) {
        onLogin(data.user);
      }
    } else {
      // 登录失败
      setErrors({ submit: data.message || '登录失败' });
    }
  } catch (error) {
    setErrors({ submit: '网络错误，请稍后重试' });
  } finally {
    setIsLoading(false);
  }
};
```

## 🌐 社交登录集成

### Google 登录

```jsx
import { GoogleLogin } from '@react-oauth/google';

const onGoogleSuccess = (credentialResponse) => {
  console.log(credentialResponse);
  // 处理 Google 登录
};

// 替换社交登录按钮为实际的 Google 登录组件
<GoogleLogin
  onSuccess={onGoogleSuccess}
  onError={() => {
    console.log('登录失败');
  }}
/>
```

### GitHub 登录

配置 OAuth 应用后重定向到 GitHub 授权页面：

```jsx
const handleGitHubLogin = () => {
  const clientId = 'YOUR_GITHUB_CLIENT_ID';
  const redirectUri = 'YOUR_REDIRECT_URI';
  window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}`;
};
```

## 📱 浏览器兼容性

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 📄 许可证

MIT License