import './App.css'

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>这是基座应用 (Port: 5173)</h1>
      <hr />
      <div style={{ border: '2px dashed #666', padding: '20px', marginBottom: '20px' }}>
        <h2>子应用 01：</h2>
        {/* name 唯一，url 指向子应用地址，iframe 解决 Vite 环境下的沙箱问题 */}
        <micro-app 
          name='sub-app-01' 
          url='http://localhost:3001/' 
          iframe
        ></micro-app>
      </div>
      <div style={{ border: '2px dashed #666', padding: '20px' }}>
        <h2>子应用 02：</h2>
        <micro-app 
          name='sub-app-02' 
          url='http://localhost:3002/' 
          iframe
        ></micro-app>
      </div>
    </div>
  )
}

export default App