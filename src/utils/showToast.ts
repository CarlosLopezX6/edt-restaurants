import { toast } from "sonner"


const defaultToastConfig = {
    duration: 2500,
    position: "top-center",
}

const buildConfig = (config?: any): any => ({
    ...defaultToastConfig,
    ...config,
})

export const showToast = {
    info: (message: string, config?: any) => toast.info(message, buildConfig(config)),
    success: (message: string, config?: any) => toast.success(message, buildConfig(config)),
    error: (message: string, config?: any) => toast.error(message, buildConfig(config)),
    warning: (message: string, config?: any) => toast.warning(message, buildConfig(config)),
}