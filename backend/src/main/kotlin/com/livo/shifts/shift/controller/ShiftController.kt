package com.livo.shifts.shift.controller

import com.livo.shifts.shift.dto.ShiftRequest
import com.livo.shifts.shift.dto.ShiftResponse
import com.livo.shifts.shift.entity.Category
import com.livo.shifts.shift.entity.ShiftStatus
import com.livo.shifts.shift.service.ShiftService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.ResponseStatus
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/shifts")
class ShiftController(
    private val shiftService: ShiftService,
) {
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    fun create(@Valid @RequestBody request: ShiftRequest): ShiftResponse =
        shiftService.create(request)

    @GetMapping
    fun list(
        @RequestParam(required = false) status: ShiftStatus?,
        @RequestParam(required = false) category: Category?,
    ): List<ShiftResponse> = shiftService.list(status, category)

    @GetMapping("/{id}")
    fun get(@PathVariable id: Long): ShiftResponse = shiftService.getById(id)
}
