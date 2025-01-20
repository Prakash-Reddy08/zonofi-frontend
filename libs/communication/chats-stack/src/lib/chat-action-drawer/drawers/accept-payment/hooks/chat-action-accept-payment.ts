import { ThemeContext } from "@zonofi/shared";
import { useContext } from "react";



export const useAcceptPayment = () => {
    const { theme } = useContext(ThemeContext);

    return {
        theme
    }
}