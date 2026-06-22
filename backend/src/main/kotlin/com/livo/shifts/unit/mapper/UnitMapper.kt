package com.livo.shifts.unit.mapper

import com.livo.shifts.unit.dto.UnitResponse
import com.livo.shifts.unit.entity.WorkUnit

fun WorkUnit.toResponse(): UnitResponse =
    UnitResponse(
        id = requireNotNull(id),
        code = code,
        name = name,
    )
