import React, { useCallback, useState } from 'react'

function App() {

  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+=-.,<>?/]}[{|"

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }

    setPassword(pass)

  }, [length, numberAllowed, charAllowed])

  // 🔥 Reset Function
  const resetSettings = () => {
    setLength(8)
    setNumberAllowed(false)
    setCharAllowed(false)
    setPassword("")
  }

  return (
    <div className='bg-gray-900 min-h-screen flex flex-col items-center justify-center text-white'>
      
      <h1 className='text-4xl mb-6'>Password Generator </h1>

      <input
        type="text"
        value={password}
        readOnly
        placeholder='qwefgh'
        className='px-4 py-2 text-black rounded mb-4 w-80 '
      />

      <div className='flex gap-4 mb-4'>
        <button
          onClick={passwordGenerator}
          className='bg-blue-500 px-4 py-2 rounded'
        >
          Generate
        </button>

        <button
          onClick={resetSettings}
          className='bg-red-500 px-4 py-2 rounded'
        >
          Reset
        </button>
      </div>

      <div className='flex gap-4 items-center'>
        
        <label>
          Length: {length}
          <input
            type="range"
            min={4}
            max={20}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </label>

        <label>
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed(prev => !prev)}
          />
          Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed(prev => !prev)}
          />
          Symbols
        </label>

      </div>
    </div>
  )
}

export default App