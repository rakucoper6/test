import React from 'react';
import LoginPage from './components/LoginPage';

function App() {
  const handleLogin = (userData) => {
    console.log('用户登录成功:', userData);
    // 这里可以添加登录后的逻辑，比如跳转到主页
    alert(`登录成功！欢迎回来，${userData.email}`);
  };

  return (
    <LoginPage onLogin={handleLogin} />
  );
}

export default App;