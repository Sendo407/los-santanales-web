<?php
/**
 * Plugin Name: Los Santanales Web
 * Description: Muestra la web nueva de Los Santanales en lugar del tema de WordPress. Se controla en Ajustes → Web nueva.
 * Version: 0.0.0
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Author: Marae blue studio
 */

if (!defined('ABSPATH')) {
    exit;
}

const LSW_ESTADOS = ['apagado', 'prueba', 'publicado'];
const LSW_COOKIE = 'ls_prueba';

register_activation_hook(__FILE__, 'lsw_activar');
// Camino normal, para las visitas que no salen por el rápido (final del archivo).
// Después de wp_loaded:20 para no dejar sin arrancar las tareas programadas (copias de UpdraftPlus).
add_action('wp_loaded', 'lsw_atender', 99);
add_filter('pre_update_option_active_plugins', 'lsw_primero');
add_action('admin_init', 'lsw_asegurar_orden');
add_action('admin_menu', 'lsw_menu');
add_action('admin_post_lsw_guardar', 'lsw_guardar');
add_filter('plugin_action_links_' . plugin_basename(__FILE__), 'lsw_enlace_ajustes');

function lsw_activar()
{
    // add_option no pisa un valor existente: reactivar conserva el estado y el enlace.
    add_option('lsw_estado', 'apagado');
    add_option('lsw_clave', wp_generate_password(24, false));
}

/** Pone este plugin el primero de la lista: así responde sin esperar a que carguen los demás. */
function lsw_primero($plugins)
{
    $yo = plugin_basename(__FILE__);
    if (!is_array($plugins) || !in_array($yo, $plugins, true)) {
        return $plugins;
    }
    return array_merge([$yo], array_values(array_diff($plugins, [$yo])));
}

/** Al actualizar con un zip no se vuelve a activar, así que el orden se revisa al entrar en el panel. */
function lsw_asegurar_orden()
{
    $plugins = get_option('active_plugins', []);
    if (is_array($plugins) && lsw_primero($plugins) !== array_values($plugins)) {
        update_option('active_plugins', $plugins);
    }
}

/** ¿Hay tareas programadas por lanzar? Entonces WordPress tiene que cargar entero. */
function lsw_tareas_pendientes()
{
    if (defined('DISABLE_WP_CRON') && DISABLE_WP_CRON) {
        return false;
    }
    return !function_exists('wp_get_ready_cron_jobs') || wp_get_ready_cron_jobs() !== [];
}

function lsw_estado()
{
    $estado = get_option('lsw_estado', 'apagado');
    return in_array($estado, LSW_ESTADOS, true) ? $estado : 'apagado';
}

function lsw_clave_valida($valor)
{
    $clave = (string) get_option('lsw_clave', '');
    return $clave !== '' && is_string($valor) && hash_equals($clave, $valor);
}

/** Lo que escribe tools/plugin-wordpress.mjs, o null si falta o está dañado. */
function lsw_mapa()
{
    $archivo = __DIR__ . '/mapa.php';
    $mapa = is_readable($archivo) ? include $archivo : null;
    return is_array($mapa) && isset($mapa['paginas']['/']) ? $mapa : null;
}

function lsw_leer($nombre)
{
    $texto = @file_get_contents(__DIR__ . '/paginas/' . $nombre);
    $marca = '__halt_compiler();';
    $pos = $texto === false ? false : strpos($texto, $marca);
    return $pos === false ? null : substr($texto, $pos + strlen($marca));
}

function lsw_poner_cookie($valor, $caduca)
{
    setcookie(LSW_COOKIE, $valor, [
        'expires' => $caduca,
        'path' => '/',
        'secure' => is_ssl(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function lsw_redirigir($destino, $codigo)
{
    header('Location: ' . $destino, true, $codigo);
    exit;
}

function lsw_atender()
{
    // Solo visitas normales: index.php es lo único que define WP_USE_THEMES.
    // El panel, wp-login, admin-ajax, wp-cron y xmlrpc no pasan por aquí.
    if (!defined('WP_USE_THEMES') || !WP_USE_THEMES || is_admin()) {
        return;
    }
    $metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($metodo !== 'GET' && $metodo !== 'HEAD') {
        return;
    }

    $estado = lsw_estado();
    if ($estado === 'apagado') {
        return;
    }

    $uri = $_SERVER['REQUEST_URI'] ?? '/';
    $partes = explode('?', $uri, 2);
    $ruta = '/' . ltrim(rawurldecode($partes[0]), '/');
    $consulta = isset($partes[1]) && $partes[1] !== '' ? '?' . $partes[1] : '';

    // La API de WordPress sigue funcionando: la usan el panel y los plugins.
    if (isset($_GET['rest_route']) || preg_match('#^/wp-json(/|$)#', $ruta)) {
        return;
    }

    $prueba = $estado === 'prueba';
    if ($prueba) {
        if (isset($_GET[LSW_COOKIE])) {
            nocache_headers();
            header('X-Robots-Tag: noindex, nofollow');
            header('Referrer-Policy: no-referrer');
            if (lsw_clave_valida($_GET[LSW_COOKIE])) {
                lsw_poner_cookie(get_option('lsw_clave'), time() + 30 * DAY_IN_SECONDS);
            } else {
                lsw_poner_cookie('', time() - DAY_IN_SECONDS);
            }
            lsw_redirigir('/', 302);
        }
        if (!lsw_clave_valida($_COOKIE[LSW_COOKIE] ?? null)) {
            return;
        }
    }

    // Si falta algo, se sale sin tocar nada y se ve la web antigua, no una página en blanco.
    $mapa = lsw_mapa();
    if ($mapa === null) {
        return;
    }

    if ($prueba) {
        nocache_headers();
        header('X-Robots-Tag: noindex, nofollow');
    } else {
        header('Cache-Control: no-cache');
    }
    // En prueba, redirecciones temporales: las permanentes se quedan guardadas en el navegador.
    $fijo = $prueba ? 302 : 301;

    // www → dominio principal (lo hacía WordPress más adelante).
    $inicio = wp_parse_url(home_url('/'));
    $dominio = $inicio['host'] . (isset($inicio['port']) ? ':' . $inicio['port'] : '');
    if (strcasecmp($_SERVER['HTTP_HOST'] ?? $dominio, 'www.' . $dominio) === 0) {
        lsw_redirigir($inicio['scheme'] . '://' . $dominio . '/' . ltrim($uri, '/'), $fijo);
    }

    $con_barra = rtrim($ruta, '/') . '/';
    $sin_barra = rtrim($ruta, '/');

    if (isset($mapa['redirecciones'][$con_barra])) {
        lsw_redirigir($mapa['redirecciones'][$con_barra], $fijo);
    }

    if (isset($mapa['archivos'][$sin_barra])) {
        $cuerpo = lsw_leer($mapa['archivos'][$sin_barra]['archivo']);
        if ($cuerpo !== null) {
            lsw_enviar(200, $mapa['archivos'][$sin_barra]['tipo'], $cuerpo);
        }
        return;
    }

    if (isset($mapa['paginas'][$con_barra])) {
        if ($ruta !== $con_barra) {
            lsw_redirigir($con_barra . $consulta, $fijo);
        }
        $cuerpo = lsw_leer($mapa['paginas'][$con_barra]);
        if ($cuerpo !== null) {
            lsw_enviar(200, 'text/html; charset=UTF-8', $cuerpo);
        }
        return;
    }

    $cuerpo = lsw_leer($mapa['error404']);
    if ($cuerpo !== null) {
        lsw_enviar(404, 'text/html; charset=UTF-8', $cuerpo);
    }
}

function lsw_enviar($codigo, $tipo, $cuerpo)
{
    status_header($codigo);
    header('Content-Type: ' . $tipo);
    header('X-Content-Type-Options: nosniff');
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') {
        echo $cuerpo;
    }
    exit;
}

/* ---------- Pantalla de Ajustes ---------- */

function lsw_menu()
{
    add_options_page('Web nueva', 'Web nueva', 'manage_options', 'los-santanales-web', 'lsw_pantalla');
}

function lsw_enlace_ajustes($enlaces)
{
    $url = admin_url('options-general.php?page=los-santanales-web');
    array_unshift($enlaces, '<a href="' . esc_url($url) . '">Ajustes</a>');
    return $enlaces;
}

function lsw_guardar()
{
    if (!current_user_can('manage_options')) {
        wp_die('No tienes permiso para cambiar esto.', '', ['response' => 403]);
    }
    check_admin_referer('lsw_guardar');

    $aviso = 'guardado';
    if (isset($_POST['nueva_clave'])) {
        update_option('lsw_clave', wp_generate_password(24, false));
        $aviso = 'clave';
    } else {
        $estado = sanitize_key(wp_unslash($_POST['estado'] ?? ''));
        if (!in_array($estado, LSW_ESTADOS, true) || ($estado !== 'apagado' && lsw_mapa() === null)) {
            $aviso = 'error';
        } else {
            update_option('lsw_estado', $estado);
        }
    }
    wp_safe_redirect(admin_url('options-general.php?page=los-santanales-web&aviso=' . $aviso));
    exit;
}

function lsw_pantalla()
{
    if (!current_user_can('manage_options')) {
        return;
    }
    $estado = lsw_estado();
    $mapa = lsw_mapa();
    $enlace = home_url('/?' . LSW_COOKIE . '=' . get_option('lsw_clave'));
    $opciones = [
        'apagado' => ['Apagado', 'Todo el mundo ve la web antigua.'],
        'prueba' => ['Prueba', 'El público ve la web antigua. La nueva solo se ve con el enlace privado.'],
        'publicado' => ['Publicado', 'Todo el mundo ve la web nueva.'],
    ];
    $avisos = [
        'guardado' => ['success', 'Guardado. Estado actual: ' . $opciones[$estado][0] . '.'],
        'clave' => ['success', 'Enlace nuevo creado. El anterior ya no funciona.'],
        'error' => ['error', 'No se ha podido guardar. Vuelve a subir el zip del plugin.'],
    ];
    $aviso = sanitize_key($_GET['aviso'] ?? '');
    ?>
    <div class="wrap">
        <h1>Web nueva de Los Santanales</h1>
        <?php if (isset($avisos[$aviso])) : ?>
            <div class="notice notice-<?php echo esc_attr($avisos[$aviso][0]); ?>"><p><?php echo esc_html($avisos[$aviso][1]); ?></p></div>
        <?php endif; ?>
        <?php if ($mapa === null) : ?>
            <div class="notice notice-error"><p>Faltan archivos de la web nueva, así que se muestra la antigua. Vuelve a subir el zip del plugin.</p></div>
        <?php else : ?>
            <p>Versión instalada: <?php echo esc_html($mapa['version']); ?></p>
        <?php endif; ?>

        <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
            <input type="hidden" name="action" value="lsw_guardar">
            <?php wp_nonce_field('lsw_guardar'); ?>
            <fieldset>
                <legend class="screen-reader-text">Qué web se muestra</legend>
                <?php foreach ($opciones as $valor => $textos) : ?>
                    <p><label>
                        <input type="radio" name="estado" value="<?php echo esc_attr($valor); ?>" <?php checked($estado, $valor); ?>>
                        <strong><?php echo esc_html($textos[0]); ?></strong>: <?php echo esc_html($textos[1]); ?>
                    </label></p>
                <?php endforeach; ?>
            </fieldset>
            <?php submit_button('Guardar'); ?>
        </form>

        <h2>Enlace privado</h2>
        <p>Funciona en el estado «Prueba». Al abrirlo, ese navegador ve la web nueva durante 30 días.</p>
        <p><input type="text" class="large-text code" readonly value="<?php echo esc_attr($enlace); ?>" aria-label="Enlace privado" onclick="this.select()"></p>
        <p>Para volver a ver la antigua en ese navegador: <code><?php echo esc_html(home_url('/?' . LSW_COOKIE . '=salir')); ?></code></p>
        <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
            <input type="hidden" name="action" value="lsw_guardar">
            <?php wp_nonce_field('lsw_guardar'); ?>
            <?php submit_button('Crear un enlace nuevo', 'secondary', 'nueva_clave'); ?>
        </form>
    </div>
    <?php
}

// Camino rápido: responder ya, antes de que carguen el resto de plugins y el tema.
if (!lsw_tareas_pendientes()) {
    lsw_atender();
}
