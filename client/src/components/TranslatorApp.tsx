import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeftRight, Camera, Copy, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TranslatorApp() {
  const [englishText, setEnglishText] = useState("");
  const [polishText, setPolishText] = useState("");
  const { toast } = useToast();

  // Simple translation dictionary for common phrases
  const simpleTranslations = {
    // English to Polish
    'hello': 'cześć',
    'thank you': 'dziękuję',
    'please': 'proszę',
    'excuse me': 'przepraszam',
    'how much': 'ile kosztuje',
    'where is': 'gdzie jest',
    'yes': 'tak',
    'no': 'nie',
    'water': 'woda',
    'food': 'jedzenie',
    'toilet': 'toaleta',
    'help': 'pomoc',
    'good morning': 'dzień dobry',
    'good evening': 'dobry wieczór',
    'goodbye': 'do widzenia',
    'restaurant': 'restauracja',
    'hotel': 'hotel',
    'train': 'pociąg',
    'bus': 'autobus',
    'ticket': 'bilet',
    'coffee': 'kawa',
    'beer': 'piwo',
    'menu': 'menu',
    'bill': 'rachunek',
    
    // Polish to English  
    'cześć': 'hello',
    'dziękuję': 'thank you',
    'proszę': 'please',
    'przepraszam': 'excuse me',
    'ile kosztuje': 'how much',
    'gdzie jest': 'where is',
    'tak': 'yes',
    'nie': 'no',
    'woda': 'water',
    'jedzenie': 'food',
    'toaleta': 'toilet',
    'pomoc': 'help',
    'dzień dobry': 'good morning',
    'dobry wieczór': 'good evening',
    'do widzenia': 'goodbye',
    'restauracja': 'restaurant',
    'hotel': 'hotel',
    'pociąg': 'train',
    'autobus': 'bus',
    'bilet': 'ticket',
    'kawa': 'coffee',
    'piwo': 'beer',
    'menu': 'menu',
    'rachunek': 'bill'
  };

  const translateText = useCallback((text: string, fromLang: 'en' | 'pl'): string => {
    if (!text.trim()) return '';

    const lowerText = text.toLowerCase().trim();
    const translation = simpleTranslations[lowerText as keyof typeof simpleTranslations];
    
    if (translation) {
      return translation;
    }
    
    return text; // Return original text if no translation found
  }, []);

  const handleEnglishChange = useCallback((value: string) => {
    setEnglishText(value);
    if (value.trim()) {
      const translated = translateText(value, 'en');
      setPolishText(translated);
    } else {
      setPolishText('');
    }
  }, [translateText]);

  const handlePolishChange = useCallback((value: string) => {
    setPolishText(value);
    if (value.trim()) {
      const translated = translateText(value, 'pl');
      setEnglishText(translated);
    } else {
      setEnglishText('');
    }
  }, [translateText]);

  const swapLanguages = () => {
    const tempEnglish = englishText;
    const tempPolish = polishText;
    setEnglishText(tempPolish);
    setPolishText(tempEnglish);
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
    // Try to open Google Lens app directly on mobile
    window.location.href = 'googleapp://lens/';
  };

  // Check if device is mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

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
          <span className="font-medium text-sm">English</span>
          <Button
            variant="outline"
            size="sm"
            onClick={swapLanguages}
            className="h-8 w-8 p-0"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </Button>
          <span className="font-medium text-sm">Polish</span>
        </div>

        {/* English Text */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">English</label>
            {englishText && (
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => speakText(englishText, 'en')}
                  className="h-6 w-6 p-0"
                >
                  <Volume2 className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(englishText)}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            )}
          </div>
          <Textarea
            placeholder="Type in English..."
            value={englishText}
            onChange={(e) => handleEnglishChange(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        {/* Polish Text */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Polish</label>
            {polishText && (
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => speakText(polishText, 'pl')}
                  className="h-6 w-6 p-0"
                >
                  <Volume2 className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(polishText)}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            )}
          </div>
          <Textarea
            placeholder="Wpisz po polsku..."
            value={polishText}
            onChange={(e) => handlePolishChange(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        {/* Google Lens Button - Mobile Only */}
        {isMobile && (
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
        )}

        {/* Translation Note */}
        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
          Works best with common words and phrases. For complex text, use Google Lens or an external translation app.
        </div>
      </CardContent>
    </Card>
  );
}