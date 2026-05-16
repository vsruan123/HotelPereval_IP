export const STATUS = {
    typing: "typing",
    success: "success",
    submitting: "submitting",
} as const;

export type StatusType = (typeof STATUS)[keyof typeof STATUS];
