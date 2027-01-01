<?php
if (!defined('WP_UNINSTALL_PLUGIN')) {
    exit;
}
delete_option('lsw_estado');
delete_option('lsw_clave');
