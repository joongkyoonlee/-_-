/**
 * Web Speech API Helper for Senior-Friendly Voice Input
 */

export interface SpeechRecognitionResultHandler {
  onResult: (text: string) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export function startVoiceRecognition(handler: SpeechRecognitionResultHandler) {
  const windowObj = window as any;
  const SpeechRecognition = windowObj.SpeechRecognition || windowObj.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    handler.onError('이 브라우저는 음성 인식을 지원하지 않습니다. 키보드로 입력해 주세요.');
    return null;
  }

  try {
    const recognition = new SpeechRecognition();
    recognition.lang = 'ko-KR';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      handler.onResult(transcript);
    };

    recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      handler.onError('음성 인식 중 오류가 발생했습니다. 다시 시도해 주세요.');
    };

    recognition.onend = () => {
      handler.onEnd();
    };

    recognition.start();
    return recognition;
  } catch (err) {
    handler.onError('음성 인식을 시작할 수 없습니다.');
    return null;
  }
}
