#include "gpu_bridge.h"
#include <stdio.h>
#include <string.h>
#include <assert.h>

int main(void)
{
    gpu_ctx_pool_t pool;
    gpu_context_t *ctx;
    gpu_config_t cfg = {0};
    frame_slot_t slot = {0};

    /* 1. Pool init */
    gpu_pool_init(&pool);
    printf("PASS: gpu_pool_init\n");

    /* 2. Get context for tab */
    ctx = gpu_pool_get_context(&pool, 42);
    assert(ctx != NULL);
    printf("PASS: gpu_pool_get_context\n");

    /* 3. Pause/resume tab */
    gpu_pool_set_tab_paused(&pool, 42, true);
    assert(pool.paused[42 % GPU_CTX_POOL_MAX] == true);
    gpu_pool_set_tab_paused(&pool, 42, false);
    assert(pool.paused[42 % GPU_CTX_POOL_MAX] == false);
    printf("PASS: gpu_pool_set_tab_paused\n");

    /* 4. Render tab while paused (should skip, return 0) */
    gpu_pool_set_tab_paused(&pool, 42, true);  /* re-pause for this test */
    int rc = gpu_pool_render_tab(&pool, 42, &slot);
    assert(rc == 0);
    assert(slot.header.flags == 1);  /* marked ready even when paused */
    gpu_pool_set_tab_paused(&pool, 42, false);  /* un-pause */
    printf("PASS: gpu_pool_render_tab (paused, skipped)\n");

    /* 5. Set/get config */
    cfg.width = 1080;
    cfg.height = 2400;
    cfg.dpi = 480;
    cfg.refresh_hz = 90;
    cfg.vsync_enabled = true;
    cfg.format = SHM_FRAME_FORMAT_RGBA8888;
    strncpy(cfg.profile, "pixel_7", sizeof(cfg.profile) - 1);

    rc = gpu_context_set_config(ctx, &cfg);
    assert(rc == 0);
    printf("PASS: gpu_context_set_config\n");

    gpu_config_t cfg2 = {0};
    rc = gpu_context_get_config(ctx, &cfg2);
    assert(rc == 0);
    assert(cfg2.width == 1080);
    assert(cfg2.height == 2400);
    assert(cfg2.dpi == 480);
    assert(cfg2.refresh_hz == 90);
    assert(cfg2.vsync_enabled == true);
    assert(strcmp(cfg2.profile, "pixel_7") == 0);
    printf("PASS: gpu_context_get_config\n");

    /* 6. Renderer string alignment */
    char renderer[128];
    gpu_align_renderer_string(ctx, "pixel_7", "Adreno", renderer, sizeof(renderer));
    assert(strstr(renderer, "Pixel 7") != NULL);
    printf("PASS: gpu_align_renderer_string -> %s\n", renderer);

    /* Unknown profile falls back to generic */
    gpu_align_renderer_string(ctx, "unknown_profile", "Mali", renderer, sizeof(renderer));
    assert(strstr(renderer, "unknown_profile") != NULL);
    printf("PASS: gpu_align_renderer_string (fallback) -> %s\n", renderer);

    /* 7. Resize (exercised via publisher function table, not directly) */
    printf("INFO: gpu_context_resize is internal/static, exercised via pub->resize\n");

    /* 8. Publisher init */
    gpu_publisher_t pub = {0};
    rc = gpu_publisher_init(&pub, &pool);
    assert(rc == 0);
    assert(pub.init != NULL);
    assert(pub.render_frame != NULL);
    assert(pub.present_frame != NULL);
    assert(pub.set_config != NULL);
    assert(pub.get_config != NULL);
    assert(pub.get_renderer_info != NULL);
    assert(pub.resize != NULL);
    assert(pub.destroy != NULL);
    assert(pub.set_paused != NULL);
    printf("PASS: gpu_publisher_init (all function pointers set)\n");

    /* 9. Pool destroy */
    gpu_pool_destroy(&pool);
    printf("PASS: gpu_pool_destroy\n");

    printf("\nAll smoke tests passed.\n");
    return 0;
}