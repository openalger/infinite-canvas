import { useEffect, useRef, useState } from "react";

/** 列表项接近视口时才返回 true，用于延迟加载图片预览。 */
export function useInView<T extends Element>(rootMargin = "240px") {
    const ref = useRef<T | null>(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        if (inView) return;
        const element = ref.current;
        if (!element) return;
        if (typeof IntersectionObserver === "undefined") {
            setInView(true);
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            setInView(true);
            observer.disconnect();
        }, { rootMargin });
        observer.observe(element);
        return () => observer.disconnect();
    }, [inView, rootMargin]);
    return { ref, inView };
}
