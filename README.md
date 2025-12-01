# 🏋️‍♂️ mycoachapp
Responsywna strona trenera personalnego wykonana w Angular.

---

## 🌐 Opis projektu

Projekt jest jednostronicową aplikacją (SPA) stworzoną w Angular, pełniącą funkcję profesjonalnej wizytówki trenera personalnego.  
Zawiera zarówno sekcje informacyjne, jak i funkcjonalny formularz do umawiania treningów.

Strona składa się z następujących sekcji:

- 🔝 Logo + menu nawigacyjne  
- 💬 Hasła reklamowe (hero banner)  
- 📄 Opis działalności  
- 🔄 Przemiany / Transformacje  
- 🏆 Osiągnięcia  
- 🖼️ Galeria  
- 👤 O mnie  
- 📅 Formularz „Umów trening”  
- ✉️ Formularz kontaktowy  
- 📞 Sekcja kontaktowa

Strona jest w 100% responsywna i działa poprawnie na urządzeniach mobilnych.

---

## 🎨 UI / UX

### 🔹 Design
Cały layout został zaprojektowany od podstaw **z użyciem Angular Material w UI strony głównej**, zgodnie z wymaganiami.

Wykonano:
- nagłówek i menu,
- sekcje strony głównej,
- formularz kontaktowy,
- layouty gridowe (np. Transformacje, Galeria),
- responsywne wersje mobilne.

### 🔹 Angular Material
Użyto:

- ✔️ `MatDatepicker`  
- ✔️ `MatSelect`  
- ✔️ `MatInput`  
- ✔️ `MatDialog`  
- ✔️ minimalne form-fieldy

Wszystkie te elementy zostały dodatkowo ostylowane tak, aby zachować spójność z resztą strony.

---

## 🛠️ Technologie

| Technologia | Zastosowanie |
|------------|--------------|
| **Angular 18+** | Główna architektura aplikacji SPA |
| **TypeScript** | Logika komponentów |
| **SCSS** | Stylowanie elementów UI |
| **Angular Material** | Datepicker, Select, Dialog |
| **Responsive Web Design** | Dostępność na wszystkich urządzeniach |

---

## 📦 Instalacja i uruchomienie

```bash
# Instalacja zależności
npm install

# Uruchomienie projektu
ng serve -o
