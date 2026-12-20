.export function_preloadAirsRockExterior
.export function_preloadAirsRockInterior
.export function_preloadKibomboMountains
.export function_preloadMagmaRockInterior
.export ptr_preloadAirsRockExterior_init
.export ptr_preloadAirsRockInterior_init
.export ptr_preloadKibomboMountains_init
.export ptr_preloadMagmaRockInterior_init

function_setPreloadFlag:
    push {r5, lr}
    ldr r5, ptr_mapLoading_lastEntrance
    ldrh r3, [r5, #0x0]
    cmp r1, r3
    bne local_setPreloadFlag_return
    ldrh r3, [r5, #0x2]
    cmp r2, r3
    bne local_setPreloadFlag_return
    bl thunk_mapLoading_setFlag

    local_setPreloadFlag_return:
        pop {r5, pc}


function_preloadAirsRockExterior:
    mov r0, #0x85
    lsl r0, r0, #0x4
    add r0, #0x4
    mov r1, #0x52
    mov r2, #0x2
    bl function_setPreloadFlag
    ldr r4, ptr_preloadAirsRockExterior_init
    bx r4

function_preloadAirsRockInterior:
    mov r0, #0x30
    lsl r0, r0, #0x4
    add r0, #0x6
    mov r1, #0x5D
    mov r2, #0x2
    bl function_setPreloadFlag
    ldr r4, ptr_preloadAirsRockInterior_init
    bx r4

function_preloadKibomboMountains:
    mov r0, #0x85
    lsl r0, r0, #0x4
    add r0, #0x8
    mov r1, #0x6B
    mov r2, #0x6
    bl function_setPreloadFlag
    ldr r4, ptr_preloadKibomboMountains_init
    bx r4

function_preloadMagmaRockInterior:
    mov r0, #0x30
    lsl r0, r0, #0x4
    add r0, #0x3
    mov r1, #0xE8
    mov r2, #0x7
    bl function_setPreloadFlag
    ldr r4, ptr_preloadMagmaRockInterior_init
    bx r4

.thunk thunk_mapLoading_setFlag, #0x08016CFD

ptr_mapLoading_lastEntrance:
    .pointer #0x02000420

ptr_preloadAirsRockExterior_init:
        .pointer #0x0

ptr_preloadAirsRockInterior_init:
        .pointer #0x0

ptr_preloadKibomboMountains_init:
        .pointer #0x0

ptr_preloadMagmaRockInterior_init:
        .pointer #0x0
