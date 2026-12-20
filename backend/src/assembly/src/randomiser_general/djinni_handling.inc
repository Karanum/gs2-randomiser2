.export function_djinniOverflowQueue
.export function_getHighestDjinniCount


function_djinniOverflowCheck:
    push {r5-r6, lr}

    bl thunk_djinniHandling_getPartySize
    cmp r0, #0x8
    beq local_djinniOverflowCheck_addDjinni

    mov r6, r0
    mov r5, #0x9
    mul r5, r0
    bl function_countPartyDjinn
    cmp r0, r5
    blt local_djinniOverflowCheck_addDjinni

    cmp r6, #0x7
    beq local_djinniOverflowCheck_toPiers

    sub r1, r0, r5
    cmp r6, #0x3
    bne local_djinniOverflowCheck_toGS1

    cmp r1, #0x7
    blt local_djinniOverflowCheck_toPiers
    sub r1, #0x7

    local_djinniOverflowCheck_toGS1:
        mov r0, #0x0

        local_djinniOverflowCheck_toGS1_loop:
            cmp r1, #0x3
            blt local_djinniOverflowCheck_characterDecided
            sub r1, #0x3
            add r0, #0x1
            b local_djinniOverflowCheck_toGS1_loop

    local_djinniOverflowCheck_toPiers:
        mov r0, #0x7

    local_djinniOverflowCheck_characterDecided:
        mov r9, r0

    local_djinniOverflowCheck_addDjinni:
        mov r0, r9
        mov r1, r7
        mov r2, r10
        bl thunk_djinniHandling_addDjinni

    pop {r5-r6, pc}


function_djinniOverflowQueue:
    push {r5, lr}

    bl thunk_djinniHandling_getPartySize
    cmp r0, #0x8
    beq local_djinniOverflowQueue_addDjinni

    mov r5, #0x9
    mul r5, r0
    bl function_countPartyDjinn
    cmp r0, r5
    blt local_djinniOverflowQueue_addDjinni

    ldr r0, ptr_djinniHandling_queue
    ldrb r1, [r0, #0x0]
    add r1, #0x1
    strb r1, [r0, #0x0]

    lsl r1, r1, #0x1
    add r0, r1
    mov r1, r7
    mov r2, r10
    strb r1, [r0, #0x0]
    strb r2, [r0, #0x1]
    b local_djinniOverflowQueue_return

    local_djinniOverflowQueue_addDjinni:
        mov r0, r9
        mov r1, r7
        mov r2, r10
        bl thunk_djinniHandling_addDjinni

    local_djinniOverflowQueue_return:
        pop {r5, pc}


function_countPartyDjinn:
    push {r5-r6, lr}
    mov r5, #0x30
    mov r6, #0x0

    local_countPartyDjinn_loop:
        mov r0, r5
        bl thunk_djinniHandling_readFlag
        add r6, r0
        add r5, #0x1
        cmp r5, #0x80
        ble local_countPartyDjinn_loop

    mov r0, r6
    pop {r5-r6, pc}


function_getHighestDjinniCount:
    push {r5-r6, lr}
    mov r5, #0x0
    mov r6, #0x0

    local_getHighestDjinniCount_loop:
        mov r0, r5
        mov r1, #0x1
        neg r1, r1
        bl thunk_djinniHandling_getCharacterDjinniCount

        cmp r0, r6
        ble local_getHighestDjinniCount_notHighest
        mov r6, r0

        local_getHighestDjinniCount_notHighest:
            add r5, #0x1
            cmp r5, #0x8
            blt local_getHighestDjinniCount_loop

    mov r0, r6
    pop {r5-r6, pc}


.thunk thunk_djinniHandling_getPartySize, #0x080AFDBD
.thunk thunk_djinniHandling_addDjinni, #0x080B0B79
.thunk thunk_djinniHandling_getCharacterDjinniCount, #0x080B0F5C
.thunk thunk_djinniHandling_readFlag, #0x08016CE5

ptr_djinniHandling_queue:
    .pointer #0x02002980