import React from 'react';//引入react核心库
import ReactDOM from 'react-dom/client';//引入react拓展库
import './index.css';//引入常用的css样式
import App from './App';//引入组件App
import reportWebVitals from './reportWebVitals';//与页面性能监控相关
// react能帮你找到index.html的div#root
const root = ReactDOM.createRoot(document.getElementById('root'));
// App组件外边包一层React.StrictMode,用于检查组件的异常,一些语法的检查等
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// 记录页面性能相关
reportWebVitals();