// Display labels for product statuses. The database values stay unchanged
// ("Available", "Unavailable", "Sold Out. We can recreate it."); only what shoppers see changes here.

export type StatusFilter = "all" | "available" | "styled-out" | "recreate";

export function getStatusKey(status?: string): Exclude<StatusFilter, "all"> {
    if (!status || status === "Available") return "available";
    if (status.toLowerCase().includes("recreate")) return "recreate";
    return "styled-out";
}

// Label shown on the product card / page. Available shows nothing.
export function getStatusLabel(status?: string): string | null {
    switch (getStatusKey(status)) {
        case "available":
            return null;
        case "recreate":
            return "Styled Out, but we can recreate it";
        case "styled-out":
            return "Styled Out";
    }
}

export function getStatusColor(status?: string): string {
    return getStatusKey(status) === "styled-out" ? "text-red-500" : "text-[#d4af37]";
}

export const STATUS_FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
    { value: "all", label: "All pieces" },
    { value: "available", label: "Available" },
    { value: "recreate", label: "Can be recreated" },
    { value: "styled-out", label: "Styled Out" },
];
