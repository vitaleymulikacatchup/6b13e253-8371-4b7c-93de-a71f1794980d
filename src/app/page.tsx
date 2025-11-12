"use client"
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth={undefined}
      sizing={undefined}
      background={undefined}
      cardStyle={undefined}
      primaryButtonStyle={undefined}
      secondaryButtonStyle={undefined}
      showBlurBottom={false}
    >
      <div className="mx-auto px-4 md:px-6">
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold mb-4">Lorem Ipsum Demo</h1>
          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-lg">Lorem ipsum dolor sit amet</p>
            <p className="text-lg">consectetur adipiscing elit</p>
            <p className="text-lg">sed do eiusmod tempor incididunt ut labore et dolore magna aliq</p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}