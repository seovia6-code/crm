import { AiChatInlineBanner } from '@/ai/components/AiChatInlineBanner';
import { useLingui } from '@lingui/react/macro';

export const AiChatApiKeyNotConfiguredMessage = () => {
  const { t } = useLingui();

  return (
    <AiChatInlineBanner>{t`Add an API key to enable AI.`}</AiChatInlineBanner>
  );
};
