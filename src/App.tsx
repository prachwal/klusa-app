import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Page } from './components/Page/Page';
import { Header } from './components/Header/Header';
import { Counter } from './components/Counter/Counter';
import { ThemeProvider } from './components/ThemeProvider';
import './App.css';

/**
 * @fileoverview Główny komponent aplikacji KLUSA-APP z obsługą routingu i globalnego stanu.
 * @packageDocumentation
 */
function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Page />} />
            <Route path="/counter" element={<Counter />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
