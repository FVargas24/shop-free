<?php

use App\Mail\NuevaContrasenaMail;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

test('pantalla de recuperar contraseña se renderiza correctamente', function () {
    $this->get(route('password.request'))->assertOk();
});

test('recuperar contraseña genera una nueva clave legible, la guarda hasheada y envía correo', function () {
    Mail::fake();

    $user = User::factory()->create([
        'email' => 'comercio@example.com',
        'password' => Hash::make('old-password-123'),
    ]);

    $response = $this->post(route('password.email'), [
        'email' => 'comercio@example.com',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertSessionHas('status');
    $response->assertSessionMissing('generated_password');

    expect(Hash::check('old-password-123', $user->fresh()->password))->toBeFalse();

    Mail::assertSent(NuevaContrasenaMail::class, function (NuevaContrasenaMail $mail) use ($user) {
        return $mail->hasTo($user->email)
            && str_starts_with($mail->newPassword, 'SF-')
            && Hash::check($mail->newPassword, $user->fresh()->password);
    });
});

test('recuperar contraseña rechaza correos no registrados', function () {
    $this->post(route('password.email'), [
        'email' => 'noexiste@example.com',
    ])->assertSessionHasErrors(['email']);
});
