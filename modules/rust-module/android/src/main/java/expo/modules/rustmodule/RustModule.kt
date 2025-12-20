package expo.modules.rustmodule

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class RustModule : Module() {
    companion object {
        init {
            System.loadLibrary("rustlib")
        }
    }
    
    external fun getHelloWorld(): String
    
    override fun definition() = ModuleDefinition {
        Name("RustModule")
        
        Function("getHelloWorld") {
            return@Function getHelloWorld()
        }
    }
}
