export {};

declare global {
    namespace NODEJS {
        interface ENV {
            BROWSER: "chrome" | "firefox" | "webkit",
            ENV: "dev" | "uat",
            BASEURL: string
        }
    }
    var browser: any;
    var context: any;
    var page: any;
    var executionWith1Login: boolean;
    var executionWithChrome: boolean;
    var obtenerMensaje: any;
    var obtenerMensajeVisible: any;
    var obtenerValorInputValue: any;
    var ObtenerEstadoMarcado: boolean;
    var validateElementVisible: boolean;
}