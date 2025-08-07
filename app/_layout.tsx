
import React from 'react'
import AppProvider from './context/AppContext'
import TabNavigator from './navigation/TabNavigator'

function App() {
  return (
    <AppProvider>
      <TabNavigator />
    </AppProvider>
  )
}

export default App
