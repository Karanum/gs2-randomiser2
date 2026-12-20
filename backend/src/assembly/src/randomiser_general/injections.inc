.export injection_tabletInteraction
.export injection_chestInteraction
.export injection_displayScoopItem_preCall
.export injection_displayItemObject
.export injection_displayScoopItem
.export injection_addItem_preCall
.export injection_addFoundItem_preCall
.export injection_useFieldPsynergy_retreat
.export injection_addDjinni
.export injection_renderMimicDisguise


injection_tabletInteraction:
    mov r0, r7
    bl function_addPseudoItem
    ldr r0, ptr_tabletInteraction_return
    bx r0


injection_chestInteraction:
    mov r0, r7
    bl function_addPseudoItem

    cmp r0, #0x0
    beq local_chestInteraction_noPseudoItem
    mov r0, r9
    bl thunk_setFlag
    ldr r0, ptr_chestInteraction_returnPseudo
    bx r0

    local_chestInteraction_noPseudoItem:
        mov r0, r6
        bl thunk_showTreasureAnimation
        mov r0, #0x53
        bl thunk_playSound

        ldr r0, ptr_chestInteraction_returnNonPseudo
        bx r0


injection_displayScoopItem_preCall:
    push {r5-r6, lr}
    mov r5, r0
    mov r0, r1
    bl function_getSpecialItemMapped

    mov r1, r0
    mov r0, r5
    bl thunk_displayItemSprite

    pop {r5-r6, pc}


injection_displayItemObject:
    mov r0, r9
    bl function_loadItemIcon

    mov r2, #0x80
    ldr r1, ptr_displayItemObject_return
    bx r1


injection_displayScoopItem:
    mov r0, r6
    bl function_loadItemIcon
    
    mov r2, r5
    ldr r1, ptr_displayScoopItem_return
    bx r1


injection_addCutsceneItem_preCall:
    push {lr}
    bl function_getSpecialItemMapped
    bl thunk_addCutsceneItem
    pop {pc}


injection_addFoundItem_preCall:
    push {r5-r6, lr}
    mov r5, r0
    mov r6, r2
    mov r0, r1
    bl function_getSpecialItemMapped

    mov r1, r0
    mov r2, r6
    mov r0, r5
    bl thunk_addFoundItem

    pop {r5, pc}


injection_useFieldPsynergy_retreat:
    mov r0, #0x9F
    lsl r0, r0, #0x4
    add r0, #0xF
    bl thunk_readFlag

    cmp r0, #0x1
    beq local_useFieldPsynergy_retreat_preventUse

    ldr r0, ptr_areaNumber
    ldrh r0, [r0, #0x0]
    cmp r0, #0x36
    beq local_useFieldPsynergy_retreat_preventUse

    ldr r0, ptr_useFieldPsynergy_retreat_returnSuccess
    bx r0

    local_useFieldPsynergy_retreat_preventUse:
        ldr r0, ptr_useFieldPsynergy_retreat_returnFail
        bx r0


injection_addDjinni:
    bl function_djinniOverflowCheck
    ldr r4, ptr_addDjinni_return
    bx r4


injection_renderMimicDisguise:
    add r0, #0x40
    cmp r7, #0x83
    beq local_renderMimicDisguise_isGroundItem
    cmp r7, #0x81
    bne local_renderMimicDisguise_return

    lsl r1, r1, #0x1
    ldr r4, ptr_mimicDisguiseList
    ldrh r1, [r4, r1]

    local_renderMimicDisguise_isGroundItem:
        bl thunk_displayItemSprite

    local_renderMimicDisguise_return:
        ldr r4, ptr_renderMimicDisguise_return
        bx r4

@ =============================

.thunk thunk_showTreasureAnimation, #0x080CF351
.thunk thunk_playSound, #0x081C0CB1
.thunk thunk_addCutsceneItem, #0x080D260D
.thunk thunk_addFoundItem, #0x080D296D
.thunk thunk_displayItemSprite, #0x080D3B29

ptr_areaNumber:
    .pointer #0x0200042C

ptr_retreatPointer:
    .pointer #0x02002950

ptr_tabletInteraction_return:
    .pointer #0x080CD0ED

ptr_chestInteraction_returnPseudo:
    .pointer #0x080CD365

ptr_chestInteraction_returnNonPseudo:
    .pointer #0x080CD327

ptr_displayItemObject_return:
    .pointer #0x080CF29D

ptr_displayScoopItem_return:
    .pointer #0x080D3B91

ptr_useFieldPsynergy_retreat_returnSuccess:
    .pointer #0x080CE795

ptr_useFieldPsynergy_retreat_returnFail:
    .pointer #0x080CE77B

ptr_addDjinni_return:
    .pointer #0x080B0B55

ptr_renderMimicDisguise_return:
    .pointer #0x080CEE01

ptr_mimicDisguiseList:
    .pointer data_mimicDisguiseList