<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Animal;
use App\Models\Event;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Users
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@puenteanimal.com',
            'password' => Hash::make('password'),
            'phone' => '123456789',
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Client User',
            'email' => 'client@example.com',
            'password' => Hash::make('password'),
            'phone' => '987654321',
            'role' => 'client',
        ]);

        // Animals
        Animal::insert([
            ['name' => 'Luna',   'species' => 'dog', 'gender' => 'female', 'birth_date' => '2023-03-15', 'size' => 'medium', 'sociability' => 5, 'description' => 'Muy sociable y activa, disfruta de los paseos y de la compañía.',         'image_url' => 'https://cdn.pixabay.com/photo/2023/07/03/19/35/pointer-8104876_1280.jpg', 'available' => true],
            ['name' => 'Max',    'species' => 'dog', 'gender' => 'male',   'birth_date' => '2025-01-10', 'size' => 'small',  'sociability' => 4, 'description' => 'Cachorro lleno de energía, aprende rápido y le encanta explorar.',         'image_url' => 'https://cdn.pixabay.com/photo/2024/07/21/11/36/dachshund-8910099_1280.jpg',       'available' => true],
            ['name' => 'Bella',  'species' => 'cat', 'gender' => 'female', 'birth_date' => '2024-04-20', 'size' => 'small',  'sociability' => 3, 'description' => 'Necesita su espacio al principio, pero cuando coge confianza es muy cercana.', 'image_url' => 'https://cdn.pixabay.com/photo/2025/08/12/08/49/cat-9769723_1280.jpg',         'available' => true],
            ['name' => 'Rocky',  'species' => 'dog', 'gender' => 'male',   'birth_date' => '2021-02-08', 'size' => 'large',  'sociability' => 4, 'description' => 'Tranquilo y observador, muy apegado a las personas de confianza.',          'image_url' => 'https://cdn.pixabay.com/photo/2015/05/24/22/33/german-longhaired-pointer-782498_1280.jpg',         'available' => true],
            ['name' => 'Milo',   'species' => 'cat', 'gender' => 'male',   'birth_date' => '2022-05-30', 'size' => 'medium', 'sociability' => 5, 'description' => 'Disfruta mucho del contacto humano y de los momentos de calma en casa.',   'image_url' => 'https://cdn.pixabay.com/photo/2022/05/08/18/13/cat-7182671_1280.jpg',         'available' => false],
            ['name' => 'Nala',   'species' => 'cat', 'gender' => 'female', 'birth_date' => '2025-03-01', 'size' => 'small',  'sociability' => 5, 'description' => 'Curiosa y activa, siempre investigando cada rincón de su entorno.',        'image_url' => 'https://cdn.pixabay.com/photo/2017/12/25/11/32/cat-3038243_1280.jpg',         'available' => true],
            ['name' => 'Bruno',  'species' => 'dog', 'gender' => 'male',   'birth_date' => '2020-06-12', 'size' => 'large',  'sociability' => 3, 'description' => 'Sereno y equilibrado, se adapta bien a hogares tranquilos.',               'image_url' => 'https://cdn.pixabay.com/photo/2017/02/22/01/46/dog-2088249_1280.jpg',         'available' => true],
            ['name' => 'Cleo',   'species' => 'cat', 'gender' => 'female', 'birth_date' => '2023-01-25', 'size' => 'small',  'sociability' => 2, 'description' => 'Prefiere la tranquilidad, pero busca compañía a su propio ritmo.',          'image_url' => 'https://cdn.pixabay.com/photo/2017/03/19/15/13/dog-2156781_1280.jpg',            'available' => true],
            ['name' => 'Thor',   'species' => 'dog', 'gender' => 'male',   'birth_date' => '2024-02-14', 'size' => 'large',  'sociability' => 5, 'description' => 'Muy activo y juguetón, ideal para personas con un estilo de vida dinámico.', 'image_url' => 'https://cdn.pixabay.com/photo/2017/12/27/13/56/dog-3042728_1280.jpg',        'available' => true],
            ['name' => 'Simba',  'species' => 'cat', 'gender' => 'male',   'birth_date' => '2021-08-03', 'size' => 'medium', 'sociability' => 4, 'description' => 'Pausado y observador, disfruta de los espacios luminosos y tranquilos.',    'image_url' => 'https://cdn.pixabay.com/photo/2020/09/21/17/54/cat-5590839_1280.jpg',         'available' => false],
            ['name' => 'Daisy',  'species' => 'dog', 'gender' => 'female', 'birth_date' => '2023-07-19', 'size' => 'small',  'sociability' => 5, 'description' => 'Muy sociable y cariñosa, se lleva bien con personas de todas las edades.',  'image_url' => 'https://cdn.pixabay.com/photo/2020/04/13/11/18/dog-5037931_1280.jpg',         'available' => true],
            ['name' => 'Oliver', 'species' => 'cat', 'gender' => 'male',   'birth_date' => '2024-03-05', 'size' => 'medium', 'sociability' => 3, 'description' => 'Curioso e independiente, siempre encuentra la manera de entretenerse solo.', 'image_url' => 'https://cdn.pixabay.com/photo/2018/05/16/14/45/kitten-3405961_1280.jpg',        'available' => true],
            ['name' => 'Hera',   'species' => 'dog', 'gender' => 'female',   'birth_date' => '2022-04-22', 'size' => 'large',  'sociability' => 4, 'description' => 'Inteligente y protectora, responde muy bien al adiestramiento.',            'image_url' => 'https://cdn.pixabay.com/photo/2017/12/27/14/00/grass-3042744_1280.jpg',            'available' => true],
            ['name' => 'Willow', 'species' => 'cat', 'gender' => 'female', 'birth_date' => '2025-02-28', 'size' => 'small',  'sociability' => 4, 'description' => 'Tranquila y afectuosa, disfruta de los momentos de descanso en compañía.', 'image_url' => 'https://cdn.pixabay.com/photo/2021/06/15/06/43/cat-6337659_1280.jpg',          'available' => true],
            ['name' => 'Buddy',  'species' => 'dog', 'gender' => 'male',   'birth_date' => '2019-09-10', 'size' => 'medium', 'sociability' => 5, 'description' => 'Animal senior muy equilibrado, ya adaptado a la vida en hogar.',           'image_url' => 'https://cdn.pixabay.com/photo/2017/10/12/20/21/dog-2845798_1280.jpg',            'available' => true],
        ]);

        // Events
        Event::insert([
            ['title' => 'Jornada de Adopción',        'description' => 'Ven a conocer a nuestros animales y encuentra a tu compañero ideal. Habrá actividades para toda la familia.',  'date' => '2026-06-10', 'location' => 'Parque Central',       'image_url' => 'https://cdn.pixabay.com/photo/2019/09/21/18/58/dog-4494554_1280.jpg'],
            ['title' => 'Maratón Solidario',          'description' => 'Corre por los animales. Toda la recaudación irá destinada al cuidado y manutención del refugio.',               'date' => '2026-07-15', 'location' => 'Estadio Municipal',    'image_url' => 'https://cdn.pixabay.com/photo/2021/09/27/10/02/running-6660187_1280.jpg'],
            ['title' => 'Formación de Voluntariado',  'description' => 'Sesión de orientación para nuevos voluntarios. Aprende cómo puedes ayudar y qué esperar en el refugio.',        'date' => '2026-08-01', 'location' => 'Sede de Puente Animal', 'image_url' => 'https://img.magnific.com/free-photo/woman-playing-with-rescue-dogs-shelter_23-2148682984.jpg'],
        ]);
    }
}
