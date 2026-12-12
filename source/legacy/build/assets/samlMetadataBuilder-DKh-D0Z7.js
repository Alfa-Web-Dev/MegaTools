function e(e){let t=e.trim();return t?t.replace(/-----BEGIN CERTIFICATE-----/gi,``).replace(/-----END CERTIFICATE-----/gi,``).replace(/\s+/g,``):``}function t(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function n(t){let n=e(t);return n?`    <md:KeyDescriptor use="signing">
      <ds:KeyInfo xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
        <ds:X509Data>
          <ds:X509Certificate>${n}</ds:X509Certificate>
        </ds:X509Data>
      </ds:KeyInfo>
    </md:KeyDescriptor>`:``}function r(e){let r=e.entityId.trim(),i=e.ssoUrl.trim(),a=e.sloUrl.trim();if(!r)return{xml:``,error:`IdP entityID is required`};if(!i)return{xml:``,error:`SSO URL is required`};let o=n(e.certificate),s=a?`    <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect" Location="${t(a)}"/>`:``;return{xml:`<?xml version="1.0" encoding="UTF-8"?>
<md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="${t(r)}">
  <md:IDPSSODescriptor protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol">
${o}
    <md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect" Location="${t(i)}"/>
${s}
  </md:IDPSSODescriptor>
</md:EntityDescriptor>`,error:``}}function i(e){let r=e.entityId.trim(),i=e.acsUrl.trim(),a=e.sloUrl.trim(),o=e.nameIdFormat.trim()||`urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress`;if(!r)return{xml:``,error:`SP entityID is required`};if(!i)return{xml:``,error:`ACS URL is required`};let s=n(e.certificate),c=a?`    <md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect" Location="${t(a)}"/>`:``;return{xml:`<?xml version="1.0" encoding="UTF-8"?>
<md:EntityDescriptor xmlns:md="urn:oasis:names:tc:SAML:2.0:metadata" entityID="${t(r)}">
  <md:SPSSODescriptor protocolSupportEnumeration="urn:oasis:names:tc:SAML:2.0:protocol" AuthnRequestsSigned="false" WantAssertionsSigned="true">
${s}
    <md:NameIDFormat>${t(o)}</md:NameIDFormat>
    <md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="${t(i)}" index="0" isDefault="true"/>
${c}
  </md:SPSSODescriptor>
</md:EntityDescriptor>`,error:``}}export{i as n,r as t};