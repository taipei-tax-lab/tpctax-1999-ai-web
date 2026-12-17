export const config = Object.freeze({
  // Package only. Enable only after separately approved hosting/domain review.
  liveEnabled: true,
  // Human-approved public GA4 Web Data Stream ID; blank/invalid disables analytics.
  ga4MeasurementId: 'G-S891SFSMBH',
  hostingUrl: 'https://services.arpa.tpctax.dof.gov.taipei/qaTax/',
  officialFaqUrl: 'https://tpctax.gov.taipei/News.aspx?n=BB8B93F0A49EAB80&sms=87415A8B9CE81B16',
  projectId: 'serviceagent-1150909',
  agentId: '094d9cb5-dc6e-49cf-a377-ce42a6fbcf57',
  location: 'global',
  languageCode: 'zh-tw',
  // Messenger Environment binding is integration-side; not a guessed HTML attribute.
  expectedEnvironment: '5f71e7c2-c752-4509-aef8-5777a6d045f6',
  messengerScript: 'https://www.gstatic.com/dialogflow-console/fast/df-messenger/prod/v1/df-messenger.js',
  sessionTtlSeconds: 1800,
  requestTimeoutMs: 60000,
  maxQueryLength: 1000,
  officialFaqOrigins: ['https://tpctax.gov.taipei'],
});
