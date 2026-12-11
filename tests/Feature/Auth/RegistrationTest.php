<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

test('registration screen can be rendered', function () {
    $response = $this->get('/register');

    $response->assertStatus(200);
});

test('new users can register without password and receive generated password', function () {
    $response = $this->post('/register', [
        'name' => 'TEST USER',
        'email' => 'test@example.com',
        'nombre_empresa' => 'TIENDA TEST',
        'celular' => '+591 71234567',
        'tipo' => 'Moda',
    ]);

    $this->assertGuest();
    $response->assertSessionHasNoErrors();
    $response->assertSessionHas('generated_password');
    $response->assertSessionHas('registered_email', 'test@example.com');

    $generatedPassword = session('generated_password');
    $user = User::where('email', 'test@example.com')->firstOrFail();

    expect($generatedPassword)->toStartWith('SF-');
    expect(Hash::check($generatedPassword, $user->password))->toBeTrue();

    // Verificar que puede iniciar sesión con la contraseña generada
    $this->post('/login', [
        'email' => 'test@example.com',
        'password' => $generatedPassword,
    ])->assertRedirect();
    $this->assertAuthenticatedAs($user);
});
