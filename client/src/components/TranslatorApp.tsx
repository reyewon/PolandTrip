import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeftRight, Camera, Copy, Volume2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TranslatorApp() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [isEnglishToPolish, setIsEnglishToPolish] = useState(true);
  const [isTranslating, setIsTranslating] = useState(false);
  const { toast } = useToast();

  const translateText = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    
    try {
      // Use LibreTranslate API (free and open source)
      const sourceLang = isEnglishToPolish ? 'en' : 'pl';
      const targetLang = isEnglishToPolish ? 'pl' : 'en';
      
      const response = await fetch('https://libretranslate.de/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          q: inputText,
          source: sourceLang,
          target: targetLang,
          format: 'text'
        })
      });
      
      if (!response.ok) {
        throw new Error('Translation failed');
      }
      
      const data = await response.json();
      setOutputText(data.translatedText || '');
    } catch (error) {
      console.error('Translation error:', error);
      toast({
        title: "Translation Error",
        description: "Unable to translate text. Please check your internet connection or try again later.",
        variant: "destructive",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLanguages = () => {
    setIsEnglishToPolish(!isEnglishToPolish);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    });
  };

  const speakText = (text: string, lang: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'en' ? 'en-US' : 'pl-PL';
      speechSynthesis.speak(utterance);
    }
  };

  const openGoogleLens = () => {
    // Try to open Google Lens app on Android
    const lensUrl = 'google-lens://';
    const fallbackUrl = 'https://lens.google.com/';
    
    // First try to open the app
    window.location.href = lensUrl;
    
    // Fallback to web version after a delay
    setTimeout(() => {
      window.open(fallbackUrl, '_blank');
    }, 1000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ArrowLeftRight className="w-5 h-5" />
          Live Translator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Language Direction */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="font-medium text-sm">
            {isEnglishToPolish ? 'English' : 'Polish'}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={swapLanguages}
            className="h-8 w-8 p-0"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </Button>
          <span className="font-medium text-sm">
            {isEnglishToPolish ? 'Polish' : 'English'}
          </span>
        </div>

        {/* Input Text */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">
              {isEnglishToPolish ? 'English' : 'Polish'}
            </label>
            {inputText && (
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => speakText(inputText, isEnglishToPolish ? 'en' : 'pl')}
                  className="h-6 w-6 p-0"
                >
                  <Volume2 className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(inputText)}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            )}
          </div>
          <Textarea
            placeholder={`Type in ${isEnglishToPolish ? 'English' : 'Polish'}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        {/* Translate Button */}
        <Button 
          onClick={translateText} 
          disabled={!inputText.trim() || isTranslating}
          className="w-full"
        >
          {isTranslating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Translating...
            </>
          ) : (
            'Translate'
          )}
        </Button>

        {/* Output Text */}
        {outputText && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">
                {isEnglishToPolish ? 'Polish' : 'English'}
              </label>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => speakText(outputText, isEnglishToPolish ? 'pl' : 'en')}
                  className="h-6 w-6 p-0"
                >
                  <Volume2 className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(outputText)}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <Textarea
              value={outputText}
              readOnly
              className="min-h-[80px] bg-gray-50"
            />
          </div>
        )}

        {/* Google Lens Button */}
        <div className="pt-2 border-t">
          <Button
            onClick={openGoogleLens}
            variant="outline"
            className="w-full"
          >
            <Camera className="w-4 h-4 mr-2" />
            Open Google Lens for Visual Translation
          </Button>
          <p className="text-xs text-gray-500 mt-1 text-center">
            Point your camera at text to translate menus, signs, and more
          </p>
        </div>
      </CardContent>
    </Card>
  );
}