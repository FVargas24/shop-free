<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NuevaContrasenaMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public User $user,
        public string $newPassword,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Tu nueva contraseña de acceso - Shop-Free',
        );
    }

    public function content(): Content
    {
        return new Content(
            htmlString: "
                <div style='font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; color: #18181b;'>
                    <h2 style='margin: 0 0 12px; color: #0284c7;'>Hola, {$this->user->name}</h2>
                    <p style='font-size: 14px; line-height: 1.5; margin: 0 0 16px;'>
                        Generamos una nueva contraseña temporal para tu cuenta en <strong>Shop-Free</strong>:
                    </p>
                    <div style='background: #f4f4f5; border: 1px solid #e4e4e7; border-radius: 12px; padding: 16px; text-align: center; margin-bottom: 16px;'>
                        <span style='font-size: 24px; font-weight: bold; letter-spacing: 2px; font-family: monospace;'>{$this->newPassword}</span>
                    </div>
                    <p style='font-size: 13px; color: #52525b; margin: 0;'>
                        Ingresa con tu correo <strong>{$this->user->email}</strong> y esta contraseña. Luego podrás cambiarla desde Configuración.
                    </p>
                </div>
            ",
        );
    }
}
