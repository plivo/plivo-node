import {
    Client
  } from '../lib/rest/client-test';
  import {
    PlivoGenericResponse
  } from '../lib/base.js';
  import assert from 'assert';
  import sinon from 'sinon';

  let client = new Client('sampleid', 'sammpletoken', 'sampleproxy');

  describe('brand', function () {
    it('should get brand', function () {
      return client.brand.get('BRPXS6E')
        .then(function (brand) {
          assert.equal(brand.brand.brandId, 'B1QSGGS')
        })
    });

    it('list brand', function () {
      return client.brand.list()
        .then(function (brand) {
          assert.equal(brand.brands.length, 2)
        })
    });

    it('create brand', function () {
        return client.brand.create("vishnu128", "3cf3e991-2f94-4910-9712-61442987a2d0","starter", false)
          .then(function (brand) {
            assert.equal(brand.brand_id, 'B1QSGGS')
          })
      });

    it('should get brand usecases', function () {
      return client.brand.get_usecases('BRPXS6E')
        .then(function (brand) {
          assert.equal(brand.brandId, 'BRPXS6E')
        })
    });

    it('should delete brand', function() {
      return client.brand.deleteBrand('BRPXS6E')
        .then(function(brand) {
          assert.equal(brand.brandId, 'BRPXS6E')
        })
    });

    it('trigger brand otp', function() {
      return client.brand.trigger_otp('BRPXS6E')
        .then(function(brand) {
          assert.equal(brand.message, 'Message sent to XXXXXXXX1234, reply YES to confirm registration.')
        })
    });

    it('should trigger Auth+ with an email', function() {
      return client.brand.trigger_authplus('BRPXS6E', {business_contact_email: 'jane.doe@example.com'})
        .then(function(response) {
          assert.equal(response.message, 'Auth+ verification started.')
          assert.equal(response.authplusStatus, 'INITIATED')
        })
    });

    it('should trigger Auth+ with the email on the profile', function() {
      return client.brand.trigger_authplus('B1QSGGS')
        .then(function(response) {
          assert.equal(response.authplusStatus, 'INITIATED')
        })
    });

    it('should resend the Auth+ PIN email', function() {
      return client.brand.resend_authplus('BRPXS6E')
        .then(function(response) {
          assert.equal(response.message, 'Verification email sent.')
        })
    });

    it('should return the Auth+ fields on get', function () {
      return client.brand.get('BRPXS6E')
        .then(function (brand) {
          assert.equal(brand.brand.authplusStatus, 'COMPLETED')
          assert.equal(brand.brand.businessContactEmail, 'jane.doe@example.com')
        })
    });

    it('should filter the list by Auth+ status', function () {
      return client.brand.list({authplus_status: 'REQUIRED,FAILED'})
        .then(function (brand) {
          assert.equal(brand.brands.length, 1)
          assert.equal(brand.brands[0].authplusStatus, 'REQUIRED')
        })
    });


  });
