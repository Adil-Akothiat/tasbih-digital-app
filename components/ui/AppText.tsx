import { Text, TextStyle } from "react-native"

type AppTextProps = {
    style?: TextStyle | TextStyle[],
    type?: "regular" | "bold" | "light",
    children: React.ReactNode,
}
export default function AppText({ style, type="regular", children, ...props }:AppTextProps) {
    const fontStyle = {
        regular: "Zain-Regular",
        bold: "Zain-Bold",
        light: "Zain-Light",
    }
    return (
        <Text
            {...props}
            style={[{ fontFamily: fontStyle[type], color: "#000" }, style]}
        >
            {children}
        </Text>
    )
};