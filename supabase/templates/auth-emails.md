# Templates de autenticação Finplan

Copie o assunto e HTML de cada seção para Authentication > Email Templates no painel Supabase. Desative rastreamento de cliques no provedor para preservar links de autenticação. O cabeçalho usa a marca textual para compatibilidade com clientes de e-mail.

## confirmation

Assunto: Bem-vindo ao Finplan! Confirme seu e-mail

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SUA CONTA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Confirme seu e-mail</h1><p style="font-size:16px;line-height:1.6">Estamos felizes em ter você aqui. Confirme seu endereço para começar a organizar suas finanças.</p><p style="margin:28px 0"><a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#176747;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Confirmar e-mail</a></p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não reconhece esta solicitação, ignore este e-mail. Não compartilhe links ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

## recovery

Assunto: Redefina sua senha

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SUA CONTA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Redefina sua senha</h1><p style="font-size:16px;line-height:1.6">Recebemos uma solicitação para redefinir sua senha.</p><p style="margin:28px 0"><a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#176747;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Redefinir senha</a></p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não reconhece esta solicitação, ignore este e-mail. Não compartilhe links ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

## magic_link

Assunto: Seu link de acesso ao Finplan

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SUA CONTA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Acesse sua conta</h1><p style="font-size:16px;line-height:1.6">Use o link seguro abaixo para entrar no Finplan.</p><p style="margin:28px 0"><a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#176747;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Entrar no Finplan</a></p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não reconhece esta solicitação, ignore este e-mail. Não compartilhe links ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

## email_change

Assunto: Confirme seu novo endereço de e-mail

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SUA CONTA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Confirme a alteração</h1><p style="font-size:16px;line-height:1.6">Confirme a alteração do endereço de e-mail da sua conta.</p><p style="margin:28px 0"><a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#176747;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Confirmar alteração</a></p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não reconhece esta solicitação, ignore este e-mail. Não compartilhe links ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

## invite

Assunto: Você recebeu um convite para o Finplan

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SUA CONTA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Você foi convidado</h1><p style="font-size:16px;line-height:1.6">Aceite o convite para criar sua conta no Finplan.</p><p style="margin:28px 0"><a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#176747;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Aceitar convite</a></p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não reconhece esta solicitação, ignore este e-mail. Não compartilhe links ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

## reauthentication

Assunto: Seu código de segurança

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SUA CONTA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Confirme sua identidade</h1><p style="font-size:16px;line-height:1.6">Use este código para confirmar a operação solicitada.</p><p style="background:#e7f3eb;padding:18px;border-radius:8px;font-size:30px;letter-spacing:5px;text-align:center;font-weight:bold">{{ .Token }}</p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não reconhece esta solicitação, ignore este e-mail. Não compartilhe links ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

# Notificações de segurança

Copie os templates abaixo para a seção Security e ative as notificações correspondentes.

## password_changed_notification

Assunto: Finplan — Sua senha foi alterada

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SEGURANÇA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Sua senha foi alterada</h1><p style="font-size:16px;line-height:1.6">Sua senha foi alterada com sucesso.</p><p style="background:#e7f3eb;padding:16px;border-radius:8px;font-size:14px">Esta é uma notificação de segurança da sua conta.</p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não realizou esta alteração, acesse o Finplan diretamente pelo navegador e proteja sua conta. Se não conseguir entrar, procure suporte. Nunca compartilhe suas senhas ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```

## email_changed_notification

Assunto: Finplan — Seu endereço de e-mail foi alterado

```html
<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;border-radius:13px 13px 0 0;font-size:26px;font-weight:800">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">SEGURANÇA</p><h1 style="font-size:26px;line-height:1.2;margin:12px 0">Seu endereço de e-mail foi alterado</h1><p style="font-size:16px;line-height:1.6">O endereço de e-mail da sua conta foi alterado de {{ .OldEmail }} para {{ .Email }}.</p><p style="background:#e7f3eb;padding:16px;border-radius:8px;font-size:14px">Esta é uma notificação de segurança da sua conta.</p><p style="color:#64756d;font-size:13px;line-height:1.6">Se você não realizou esta alteração, acesse o Finplan diretamente pelo navegador e proteja sua conta. Se não conseguir entrar, procure suporte. Nunca compartilhe suas senhas ou códigos de segurança.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>
```
