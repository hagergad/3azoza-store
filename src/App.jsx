import { Toaster } from "react-hot-toast";

import AppRouter from "./routes/AppRouter";
import { ThemeProvider } from "./context/ThemeContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider>
          <AppRouter />
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: "var(--color-surface)",
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
              },
              success: {
                iconTheme: {
                  primary: "var(--color-primary)",
                  secondary: "#FFFFFF",
                },
              },
              error: {
                iconTheme: {
                  primary: "var(--color-danger)",
                  secondary: "#FFFFFF",
                },
              },
            }}
          />
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  );
}

export default App;