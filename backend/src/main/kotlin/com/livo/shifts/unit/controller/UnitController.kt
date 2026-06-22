package com.livo.shifts.unit.controller

import com.livo.shifts.unit.dto.UnitResponse
import com.livo.shifts.unit.service.UnitService
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/units")
class UnitController(
    private val unitService: UnitService,
) {
    @GetMapping
    fun listUnits(): List<UnitResponse> = unitService.listUnits()
}
