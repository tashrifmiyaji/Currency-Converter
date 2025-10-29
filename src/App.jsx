import { CurrencyConverter } from "./CurrencyConverter";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

export const App = () => {
    const queryClient = new QueryClient()

    return(
        <QueryClientProvider client={queryClient}>
            <CurrencyConverter/>
        </QueryClientProvider>
    )
}