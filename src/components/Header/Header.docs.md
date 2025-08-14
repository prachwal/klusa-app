# Header Documentation

---
# Header

Komponent nagłówka aplikacji KLUSA. Wyświetla tytuł, logo i dynamiczne przyciski logowania/wylogowywania.

## Props
- `title` – tekst nagłówka

## Funkcjonalność
- Wbudowany stan logowania (`isLoggedIn`) zarządzany lokalnie.
- Przycisk "Log in" loguje użytkownika.
- Przycisk "Sign up" loguje i rejestruje użytkownika.
- Przycisk "Log out" wylogowuje użytkownika.
- Stan przycisków zmienia się dynamicznie.

## Przykład użycia
```tsx
<Header title="Moja aplikacja" />
```
```
