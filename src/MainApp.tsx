import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingSpinner from "./components/LoadingSpinner";

// Lazy load pages for code splitting
const Index = lazy(() => import("./pages/Index"));
const LandofBear = lazy(() => import("./pages/LandOfBear"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Music loads lazily after app mount - reduces initial bundle
const Music = lazy(() => import("@/components/Music"));

const queryClient = new QueryClient();

/**
 * MainApp - Contains all heavy providers and routes
 * Only loaded AFTER first paint via App.tsx Boot pattern
 */
export default function MainApp() {
    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <Suspense fallback={null}>
                    <Music />
                </Suspense>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                    <Suspense fallback={<LoadingSpinner />}>
                        <Routes>
                            <Route path="/" element={<Index />} />
                            <Route path="/human" element={<Index />} />
                            <Route path="/elven" element={<Index />} />
                            <Route path="/demon" element={<Index />} />
                            <Route path="/bear" element={<LandofBear />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Suspense>
                </BrowserRouter>
            </TooltipProvider>
        </QueryClientProvider>
    );
}
